import { expect, test } from "claude-code/testing";

const COUNTS = { matchedPeople: 1, newPeople: 2, ambiguousPeople: 0, heldPeople: 0, conflictingPeople: 0, filesMissing: 0 };

// A project folder /p in memory: `files` holds its files by path, and `calls` records each call to GedFire's server.
// `imports` is what GedFire answers to an import; `connected: false` is a server that did not start.
function folder(on, files: Record<string, string>, { connected = true, imports = { success: true, errors: [] as string[], counts: COUNTS } } = {}) {
  const calls: { server: string; tool: string; args: Record<string, unknown> }[] = [];
  const at = (path: string) => path.replace(/\\/g, "/").replace(/^.*?\/p\//, "/p/");
  on("mcp.connect", () => ({ value: connected ? { isConnected: true, server: "plugin:slooth:gedfire" } : { isConnected: false, reason: "failed", message: "Connection closed" } }));
  on("mcp.call", ($, e) => {
    calls.push(e);
    return { value: { content: [{ type: "text", text: JSON.stringify(imports) }], isError: !imports.success } };
  });
  on("session.root", () => ({ value: "/p" }));
  on("fs.exists", ($, e) => ({ value: at(e.path) in files }));
  on("fs.read", ($, e) => ({ value: files[at(e.path)] }));
  on("fs.write", ($, e) => {
    files[at(e.path)] = e.text;
    return { value: undefined };
  });
  on("fs.copy", ($, e) => {
    files[at(e.to)] = files[at(e.from)];
    return { value: undefined };
  });
  return { files, calls };
}

const project = (targets: object) => JSON.stringify({ researchTargets: { purpose: "surnameStudy", importGedcom: null, ...targets } });
const person = { name: "Sarah Jane Ashby", born: null, died: null };

// Starts a session in a folder whose project.json holds `projectText` (undefined: no such file).
async function start($, on, projectText?: string) {
  on("classic.SessionStart", () => ({}));
  folder(on, projectText === undefined ? {} : { "/p/project.json": projectText });
  const result = await $.classic.SessionStart({ source: "startup" });
  return result.additionalContext.join("\n");
}

const init = ($) => $.tool.call({ tool: "mcp__slooth__init_project" });
const readPurpose = ($) => $.tool.call({ tool: "mcp__slooth__research_purpose" });

test("a folder with no project file asks for setup", async ($, on) => {
  expect(await start($, on)).toContain("Run the slooth:setup skill first");
});

test("a set-up project names its purpose", async ($, on) => {
  expect(await start($, on, "﻿" + project({}))).toContain("surname-study.md");
});

test("a broken project file is reported, not guessed", async ($, on) => {
  expect(await start($, on, "{")).toContain("cannot be used");
});

test("each purpose names its own file", async ($, on) => {
  const { files } = folder(on, {});
  const expected = { ancestors: "ancestors.md", descendants: "descendants.md", surnameStudy: "surname-study.md", lineage: "lineage.md", question: "question.md" };
  for (const [purpose, name] of Object.entries(expected)) {
    files["/p/project.json"] = project({ purpose });
    const { result } = await readPurpose($);
    expect(result).toContain(`${purpose} `);
    expect(result).toContain(`/skills/research-purpose/references/${name}`);
  }
});

test("an unknown purpose is refused", async ($, on) => {
  folder(on, { "/p/project.json": project({ purpose: "everything" }) });
  expect(JSON.stringify(await readPurpose($))).toContain("is not one of");
});

test("the purpose tool sends a folder with no project file to setup", async ($, on) => {
  folder(on, {});
  expect(JSON.stringify(await readPurpose($))).toContain("run the slooth:setup skill first");
});

test("with no file to import, setup writes nothing to the tree, which GedFire makes", async ($, on) => {
  const { files, calls } = folder(on, { "/p/project.json": project({ startingPoint: { person } }) });
  expect(JSON.stringify(await init($))).toContain("by a reviewed changeset");
  expect(calls).toEqual([]);
  expect(Object.keys(files)).toEqual(["/p/project.json"]);
});

const pendingImport = (path: string) => ({ path, status: "pending", importedOn: null });
const importOf = (files: Record<string, string>) => JSON.parse(files["/p/project.json"]).researchTargets.importGedcom;

test("a pending file is merged through GedFire's server, once, and marked imported", async ($, on) => {
  const { files, calls } = folder(on, {
    "/p/project.json": project({ startingPoint: { person }, importGedcom: pendingImport("/p/in/family.gdz") }),
    "/p/in/family.gdz": "zip",
  });
  const report = JSON.stringify(await init($));
  expect(calls).toEqual([{ server: "plugin:slooth:gedfire", tool: "import_gedcom", args: { sourcePath: "/p/in/family.gdz", reportPath: "import-report.json", overwrite: true } }]);
  expect(report).toContain("2 new people, 1 already in the tree");
  expect(importOf(files).status).toBe("imported");
  expect(importOf(files).importedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});

test("a file outside the project folder is copied into imports/ and that copy is merged", async ($, on) => {
  const { files, calls } = folder(on, {
    "/p/project.json": project({ importGedcom: pendingImport("C:\\Users\\me\\Downloads\\family.ged") }),
    "C:/Users/me/Downloads/family.ged": "0 HEAD\n0 TRLR\n",
  });
  await init($);
  expect(files["/p/imports/family.ged"]).toBe("0 HEAD\n0 TRLR\n");
  expect(calls[0].args.sourcePath).toBe("/p/imports/family.ged");
  expect(importOf(files)).toMatchObject({ path: "C:\\Users\\me\\Downloads\\family.ged", status: "imported" });
});

test("an imported file is not imported again", async ($, on) => {
  const { calls } = folder(on, { "/p/project.json": project({ importGedcom: { path: "/p/source.ged", status: "imported", importedOn: "2026-01-02" } }) });
  await init($);
  expect(calls).toEqual([]);
});

test("a file GedFire refuses stays pending and its errors are reported", async ($, on) => {
  const { files } = folder(on, {
    "/p/project.json": project({ importGedcom: pendingImport("/p/source.ged") }),
    "/p/source.ged": "bad",
  }, { imports: { success: false, errors: ["a pointer does not resolve"], counts: null } });
  expect(JSON.stringify(await init($))).toContain("a pointer does not resolve");
  expect(importOf(files).status).toBe("pending");
});

test("a file to import that does not exist is reported, and nothing is called", async ($, on) => {
  const { calls } = folder(on, { "/p/project.json": project({ importGedcom: pendingImport("/p/none.ged") }) });
  expect(JSON.stringify(await init($))).toContain("does not exist");
  expect(calls).toEqual([]);
});

test("a gedfire server that did not start stops the import, which stays pending", async ($, on) => {
  const { files } = folder(on, {
    "/p/project.json": project({ importGedcom: pendingImport("/p/source.ged") }),
    "/p/source.ged": "0 HEAD\n0 TRLR\n",
  }, { connected: false });
  expect(JSON.stringify(await init($))).toContain("not connected: Connection closed");
  expect(importOf(files).status).toBe("pending");
});

test("every session is told that only GedFire edits a GEDCOM file", async ($, on) => {
  expect(await start($, on)).toContain("Never edit a GEDCOM file by hand");
});

test("a file tool cannot write a GEDCOM file, but writes other files", async ($, on) => {
  const written: string[] = [];
  on("tool.call", { tool: "Write" }, ($, e) => {
    written.push(e.file_path);
    return { result: "ok" };
  });
  const write = (file_path: string) => $.tool.call({ tool: "Write", file_path, content: "x" });
  expect(JSON.stringify(await write("C:\\tree\\master.GED"))).toContain("Never edit a GEDCOM file by hand");
  await write("/p/project.json");
  expect(written).toEqual(["/p/project.json"]);
});
