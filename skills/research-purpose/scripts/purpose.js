#!/usr/bin/env node
// purpose.js — names the one purpose file to load for a project's kind of research.
//
//   node purpose.js [--project <path of project.json>]
//
// Reads project.json (by default in the current folder, the project root), checks its researchTargets.purpose, and prints
// one line:
//   <purpose> <absolute path of references/<file>.md>
// Exits 3 when project.json does not exist yet (run the setup skill), and 2 when it is unreadable or its purpose is unknown.
"use strict";
const fs = require("fs");
const path = require("path");

const PURPOSE_FILES = {
  ancestors: "ancestors.md",
  descendants: "descendants.md",
  surnameStudy: "surname-study.md",
  lineage: "lineage.md",
  question: "question.md",
};

// The purpose and its file for the project file at projectPath; throws with the reason when either cannot be found. A missing
// project file throws an error with code "NO_PROJECT", because the project has not been set up yet.
function purposeFile(projectPath) {
  const file = path.resolve(projectPath);
  if (!fs.existsSync(file)) {
    throw Object.assign(new Error(`no project file at ${file}: run the setup skill first`), { code: "NO_PROJECT" });
  }
  const project = JSON.parse(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  const purpose = project && project.researchTargets && project.researchTargets.purpose;
  if (!Object.prototype.hasOwnProperty.call(PURPOSE_FILES, purpose)) {
    throw new Error(`${file}: researchTargets.purpose "${purpose}" is not one of ${Object.keys(PURPOSE_FILES).join(", ")}`);
  }
  return { purpose, file: path.resolve(__dirname, "..", "references", PURPOSE_FILES[purpose]) };
}

function main() {
  const args = process.argv.slice(2);
  const i = args.indexOf("--project");
  const projectPath = i >= 0 ? args[i + 1] : "project.json";
  if (!projectPath) {
    console.error("usage: purpose.js [--project <path of project.json>]");
    process.exit(2);
  }
  try {
    const { purpose, file } = purposeFile(projectPath);
    console.log(`${purpose} ${file}`);
  } catch (e) {
    console.error(e.message);
    process.exit(e.code === "NO_PROJECT" ? 3 : 2);
  }
}

if (require.main === module) main();

module.exports = { purposeFile, PURPOSE_FILES };
