"use strict";
// purpose.js names exactly one purpose file, and that file exists, for every purpose the project format allows.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { purposeFile, PURPOSE_FILES } = require("../purpose.js");

function projectWithPurpose(purpose) {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "purpose-")), "project.json");
  fs.writeFileSync(file, JSON.stringify({ slooth: 1, project: "Test", researchTargets: { purpose } }));
  return file;
}

test("each purpose names its own file, and the file exists", () => {
  for (const purpose of Object.keys(PURPOSE_FILES)) {
    const result = purposeFile(projectWithPurpose(purpose));
    assert.equal(result.purpose, purpose);
    assert.equal(path.basename(result.file), PURPOSE_FILES[purpose]);
    assert.ok(fs.existsSync(result.file), result.file);
  }
});

test("a missing project file is reported as not set up, so the skill can run setup", () => {
  const file = projectWithPurpose("surnameStudy");
  fs.rmSync(file);
  assert.throws(() => purposeFile(file), (e) => e.code === "NO_PROJECT" && /run the setup skill/.test(e.message));
});

test("an unknown purpose is refused", () => {
  assert.throws(() => purposeFile(projectWithPurpose("everything")), /"everything" is not one of/);
});
