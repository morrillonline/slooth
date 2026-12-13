#!/usr/bin/env node
// init-project.js — creates the master tree for a saved project and registers the GedFire MCP server for it.
//
//   node init-project.js
//
// Run from the project root, after setup has written project.json. It never overwrites master.ged.
//   master.ged  kept when it exists; otherwise made from a pending GEDCOM import, or seeded with the one person
//               the project names first.
//   .mcp.json   gets a "gedfire" server on master.ged; other servers and other GedFire options are kept.
// Prints one line for each of the two. Exits 4 when GedFire is not installed, and 2 on any other failure.
"use strict";
const fs = require("fs");
const path = require("path");
const childProcess = require("child_process");

const TREE = "master.ged";
const NAME_SUFFIX = /^(jr|sr|ii|iii|iv)\.?$/i;

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8").replace(/^﻿/, ""));
}

function writeJson(file, value) {
  fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n", "utf8");
}

function runGedfire(args, cwd) {
  const result = childProcess.spawnSync("gedfire", args, { cwd, encoding: "utf8" });
  if (result.error && result.error.code === "ENOENT") {
    throw Object.assign(new Error("GedFire is not installed (no gedfire command found)"), { code: "NO_GEDFIRE" });
  }
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`gedfire ${args[0]} failed: ${(result.stderr || result.stdout || "").trim()}`);
}

// A name written first middle last, in GEDCOM form: "John Paul /Ashby/ Jr.".
function gedcomName(name) {
  const words = name.trim().split(/\s+/);
  const suffix = words.length > 2 && NAME_SUFFIX.test(words[words.length - 1]) ? words.pop() : "";
  if (words.length === 1) return words[0];
  const surname = words.pop();
  return [...words, `/${surname}/`, suffix].filter(Boolean).join(" ");
}

// The person the project names first, whose record starts an empty tree.
function firstPerson(targets) {
  const person = (targets.startingPoint && targets.startingPoint.person) || targets.ancestor || targets.applicant ||
    (targets.question && targets.question.about);
  if (!person || !person.name) throw new Error("project.json names no person to start the tree with: run setup again and name one");
  return person;
}

function localDate(now) {
  const two = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

function createTree(root, gedfire, now) {
  const projectFile = path.join(root, "project.json");
  const project = readJson(projectFile);
  const targets = project.researchTargets;
  const pending = targets.importGedcom && targets.importGedcom.status === "pending" ? targets.importGedcom : null;
  if (fs.existsSync(path.join(root, TREE))) {
    return `kept the existing ${TREE}` + (pending ? `; ${pending.path} was NOT imported, because merging into a tree is not supported yet` : "");
  }
  if (pending) {
    if (!fs.existsSync(pending.path)) throw new Error(`the file to import does not exist: ${pending.path}`);
    gedfire(["upgrade", "--input", pending.path, "--output", TREE], root);
    targets.importGedcom = { path: pending.path, status: "imported", importedOn: localDate(now) };
    writeJson(projectFile, project);
    return `imported ${pending.path} into ${TREE}`;
  }
  const person = firstPerson(targets);
  gedfire(["create", "--output", TREE, "--name", gedcomName(person.name)], root);
  return `created ${TREE} with ${person.name}`;
}

function registerServer(root) {
  const file = path.join(root, ".mcp.json");
  const config = fs.existsSync(file) ? readJson(file) : {};
  config.mcpServers = config.mcpServers || {};
  const server = config.mcpServers.gedfire;
  if (!server) {
    config.mcpServers.gedfire = { command: "gedfire", args: ["mcp", "--input", TREE] };
    writeJson(file, config);
    return "added the gedfire server to .mcp.json";
  }
  const at = Array.isArray(server.args) ? server.args.indexOf("--input") : -1;
  if (at < 0 || at + 1 >= server.args.length) throw new Error(`${file}: the gedfire server has no --input argument; fix or remove that entry`);
  if (path.resolve(root, server.args[at + 1]) === path.resolve(root, TREE)) return "the gedfire server in .mcp.json already uses master.ged";
  server.args[at + 1] = TREE;
  writeJson(file, config);
  return "pointed the gedfire server in .mcp.json at master.ged";
}

// Returns the two report lines. gedfire(args, cwd) runs the GedFire command.
function initProject(root, { gedfire = runGedfire, now = new Date() } = {}) {
  gedfire(["--version"], root);
  return [`tree: ${createTree(root, gedfire, now)}`, `mcp: ${registerServer(root)}`];
}

function main() {
  if (process.argv.length > 2) {
    console.error("usage: init-project.js (run from the project root, where project.json is)");
    process.exit(2);
  }
  try {
    initProject(process.cwd()).forEach((line) => console.log(line));
  } catch (e) {
    console.error(e.message);
    process.exit(e.code === "NO_GEDFIRE" ? 4 : 2);
  }
}

if (require.main === module) main();

module.exports = { initProject, gedcomName };
