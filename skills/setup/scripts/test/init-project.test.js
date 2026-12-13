"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { initProject, gedcomName } = require("../init-project.js");

function makeRoot(targets) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "slooth-init-"));
  const researchTargets = { purpose: "surnameStudy", importGedcom: null, startingPoint: null, ancestor: null, applicant: null, question: null, ...targets };
  fs.writeFileSync(path.join(root, "project.json"), JSON.stringify({ researchTargets }));
  return root;
}

// Stands in for the GedFire command: records each call and writes the file named by --output.
function fakeGedfire() {
  const calls = [];
  const run = (args, cwd) => {
    calls.push(args);
    const at = args.indexOf("--output");
    if (at >= 0) fs.writeFileSync(path.join(cwd, args[at + 1]), "0 HEAD\n0 TRLR\n");
  };
  return { calls, run };
}

const readJson = (root, name) => JSON.parse(fs.readFileSync(path.join(root, name), "utf8"));
const person = { name: "Sarah Jane Ashby", born: null, died: null };

test("gedcomName marks the surname and keeps a suffix after it", () => {
  assert.equal(gedcomName("Sarah Jane Ashby"), "Sarah Jane /Ashby/");
  assert.equal(gedcomName("John Ashby Jr."), "John /Ashby/ Jr.");
  assert.equal(gedcomName("Sarah"), "Sarah");
});

test("a new surname study gets a tree with the named person and a gedfire server", () => {
  const root = makeRoot({ startingPoint: { person } });
  const gedfire = fakeGedfire();
  initProject(root, { gedfire: gedfire.run });
  assert.deepEqual(gedfire.calls[1], ["create", "--output", "master.ged", "--name", "Sarah Jane /Ashby/"]);
  assert.deepEqual(readJson(root, ".mcp.json").mcpServers.gedfire, { command: "gedfire", args: ["mcp", "--input", "master.ged"] });
});

test("a pending import becomes the tree and is marked imported", () => {
  const source = path.join(os.tmpdir(), `slooth-source-${process.pid}.ged`);
  fs.writeFileSync(source, "0 HEAD\n0 TRLR\n");
  const root = makeRoot({ importGedcom: { path: source, status: "pending", importedOn: null } });
  const gedfire = fakeGedfire();
  initProject(root, { gedfire: gedfire.run, now: new Date(2026, 0, 5) });
  assert.deepEqual(gedfire.calls[1], ["upgrade", "--input", source, "--output", "master.ged"]);
  assert.deepEqual(readJson(root, "project.json").researchTargets.importGedcom, { path: source, status: "imported", importedOn: "2026-01-05" });
});

test("an existing tree is never overwritten, and other servers and options are kept", () => {
  const root = makeRoot({});
  fs.writeFileSync(path.join(root, "master.ged"), "mine");
  fs.writeFileSync(path.join(root, ".mcp.json"), JSON.stringify({
    mcpServers: { other: { command: "x" }, gedfire: { command: "gedfire", args: ["mcp", "--input", "old/tree.ged", "--policy", "p.json"] } },
  }));
  const gedfire = fakeGedfire();
  initProject(root, { gedfire: gedfire.run });
  assert.equal(fs.readFileSync(path.join(root, "master.ged"), "utf8"), "mine");
  assert.equal(gedfire.calls.length, 1);
  const servers = readJson(root, ".mcp.json").mcpServers;
  assert.deepEqual(servers.other, { command: "x" });
  assert.deepEqual(servers.gedfire.args, ["mcp", "--input", "master.ged", "--policy", "p.json"]);
});

test("a project naming no person cannot start an empty tree", () => {
  assert.throws(() => initProject(makeRoot({}), { gedfire: fakeGedfire().run }), /names no person/);
});
