import { expect, test } from "claude-code/testing";

const COUNTS = { matchedPeople: 1, newPeople: 2, ambiguousPeople: 0, heldPeople: 0, conflictingPeople: 0, filesMissing: 0 };

// A project folder /p in memory: `files` holds its files by path, and `runs` records each gedfire command. `imports`
// is what GedFire answers to an import.
function folder(on, files: Record<string, string>, { gedfire = "installed", imports = { success: true, errors: [] as string[], counts: COUNTS } } = {}) {
  const runs: string[][] = [];
  const connects: string[] = [];
  const at = (path: string) => path.replace(/\\/g, "/").replace(/^.*?\/p\//, "/p/");
  on("mcp.connect", ($, e) => {
    connects.push(e.server);
    return { value: { isConnected: true, server: "plugin:slooth:gedfire" } };
  });
  on("session.root", () => ({ value: "/p" }));
  on("fs.exists", ($, e) => ({ value: at(e.path) in files }));
  on("fs.read", ($, e) => ({ value: files[at(e.path)] }));
  on("fs.write", ($, e) => {
    files[at(e.path)] = e.text;
    return { value: undefined };
  });
  on("process.run", ($, e) => {
    if (gedfire === "missing") return { deny: "spawn gedfire ENOENT" };
    runs.push(e.argv.slice(1));
    const output = e.argv.indexOf("--output");
    if (output >= 0) files[`/p/${e.argv[output + 1]}`] = "0 HEAD\n0 TRLR\n";
    const call = e.argv.includes("import_gedcom");
    const exitCode = call && !imports.success ? 1 : 0;
    return { value: { exitCode, stdout: call ? JSON.stringify(imports) : "", stderr: "", isStdoutTruncated: false, isStderrTruncated: false } };
  });
  return { files, runs, connects };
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

test("a new surname study gets a tree with the named person, and the plugin's gedfire server connects in the same session", async ($, on) => {
  const { files, runs, connects } = folder(on, { "/p/project.json": project({ startingPoint: { person } }) });
  expect(JSON.stringify(await init($))).toContain("connected the gedfire server to master.ged");
  expect(runs[1]).toEqual(["create", "--output", "master.ged", "--name", "Sarah Jane /Ashby/"]);
  expect(connects).toEqual(["gedfire"]);
  expect("/p/.mcp.json" in files).toBe(false);
});

test("a name suffix stays after the surname", async ($, on) => {
  const { runs } = folder(on, { "/p/project.json": project({ startingPoint: { person: { ...person, name: "John Ashby Jr." } } }) });
  await init($);
  expect(runs[1]).toContain("John /Ashby/ Jr.");
});

const pendingImport = (path: string) => ({ path, status: "pending", importedOn: null });
const importCall = ["tools", "call", "import_gedcom", "--input", "master.ged", "--args", ".slooth/import.json"];
const importOf = (files: Record<string, string>) => JSON.parse(files["/p/project.json"]).researchTargets.importGedcom;

test("a new tree is seeded, the pending file is merged into it, and it is marked imported", async ($, on) => {
  const { files, runs } = folder(on, {
    "/p/project.json": project({ startingPoint: { person }, importGedcom: pendingImport("/p/in/family.gdz") }),
    "/p/in/family.gdz": "zip",
  });
  const report = JSON.stringify(await init($));
  expect(runs[1]).toEqual(["create", "--output", "master.ged", "--name", "Sarah Jane /Ashby/"]);
  expect(runs[2]).toEqual(importCall);
  expect(JSON.parse(files["/p/.slooth/import.json"]).sourcePath).toBe("/p/in/family.gdz");
  expect(report).toContain("2 new people, 1 already in the tree");
  expect(importOf(files).status).toBe("imported");
  expect(importOf(files).importedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});

test("a pending file is merged into a tree that already exists", async ($, on) => {
  const { files, runs } = folder(on, {
    "/p/project.json": project({ importGedcom: pendingImport("/p/source.ged") }),
    "/p/source.ged": "0 HEAD\n0 TRLR\n",
    "/p/master.ged": "mine",
  });
  await init($);
  expect(runs).toEqual([["--version"], importCall]);
  expect(importOf(files).status).toBe("imported");
});

test("an imported file is not imported again", async ($, on) => {
  const { runs } = folder(on, {
    "/p/project.json": project({ importGedcom: { path: "/p/source.ged", status: "imported", importedOn: "2026-01-02" } }),
    "/p/master.ged": "mine",
  });
  await init($);
  expect(runs).toEqual([["--version"]]);
});

test("a file GedFire refuses stays pending and its errors are reported", async ($, on) => {
  const { files } = folder(on, {
    "/p/project.json": project({ importGedcom: pendingImport("/p/source.ged") }),
    "/p/source.ged": "bad",
    "/p/master.ged": "mine",
  }, { imports: { success: false, errors: ["a pointer does not resolve"], counts: null } });
  expect(JSON.stringify(await init($))).toContain("a pointer does not resolve");
  expect(importOf(files).status).toBe("pending");
});

test("a first person who is not in the file is reported", async ($, on) => {
  folder(on, {
    "/p/project.json": project({ startingPoint: { person }, importGedcom: pendingImport("/p/source.ged") }),
    "/p/source.ged": "0 HEAD\n0 TRLR\n",
  }, { imports: { success: true, errors: [], counts: { ...COUNTS, matchedPeople: 0 } } });
  expect(JSON.stringify(await init($))).toContain("Sarah Jane Ashby was not found in the file");
});

test("a file to import that does not exist stops setup before the tree is made", async ($, on) => {
  const { runs } = folder(on, { "/p/project.json": project({ startingPoint: { person }, importGedcom: pendingImport("/p/none.ged") }) });
  expect(JSON.stringify(await init($))).toContain("does not exist");
  expect(runs).toEqual([["--version"]]);
});

test("an existing tree is never overwritten, and other servers and options are kept", async ($, on) => {
  const config = { mcpServers: { other: { command: "x" }, gedfire: { command: "gedfire", args: ["mcp", "--input", "old/tree.ged", "--policy", "p.json"] } } };
  const { files, runs, connects } = folder(on, { "/p/project.json": project({}), "/p/master.ged": "mine", "/p/.mcp.json": JSON.stringify(config) });
  await init($);
  expect(files["/p/master.ged"]).toBe("mine");
  expect(runs).toEqual([["--version"]]);
  expect(connects).toEqual([]);
  const servers = JSON.parse(files["/p/.mcp.json"]).mcpServers;
  expect(servers.other).toEqual({ command: "x" });
  expect(servers.gedfire.args).toEqual(["mcp", "--input", "master.ged", "--policy", "p.json"]);
});

test("a project naming no person cannot start an empty tree", async ($, on) => {
  folder(on, { "/p/project.json": project({}) });
  expect(JSON.stringify(await init($))).toContain("names no person");
});

test("a missing GedFire is reported and nothing is written", async ($, on) => {
  const { files } = folder(on, { "/p/project.json": project({ startingPoint: { person } }) }, { gedfire: "missing" });
  expect(JSON.stringify(await init($))).toContain("check that GedFire is installed");
  expect(Object.keys(files)).toEqual(["/p/project.json"]);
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
