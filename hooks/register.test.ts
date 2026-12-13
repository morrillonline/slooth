import { expect, test } from "claude-code/testing";

// Starts a session in a folder whose project.json holds `projectText` (undefined: no such file).
async function start($, on, projectText?: string) {
  on("classic.SessionStart", () => ({}));
  on("session.root", () => ({ value: "/p" }));
  on("fs.exists", () => ({ value: projectText !== undefined }));
  on("fs.read", () => ({ value: projectText }));
  const result = await $.classic.SessionStart({ source: "startup" });
  return result.additionalContext.join("\n");
}

test("a folder with no project file asks for setup", async ($, on) => {
  expect(await start($, on)).toContain("Run the slooth:setup skill first");
});

test("a set-up project names its purpose", async ($, on) => {
  expect(await start($, on, '﻿{"researchTargets":{"purpose":"surnameStudy"}}')).toContain("surname-study.md");
});

test("a broken project file is reported, not guessed", async ($, on) => {
  expect(await start($, on, "{")).toContain("cannot be used");
});
