import { expect, test } from "claude-code/testing";

// A project folder /p in memory: `files` holds its files by path, and `runs` records each gedfire command.
function folder(on, files: Record<string, string>, { gedfire = "installed" } = {}) {
  const runs: string[][] = [];
  const at = (path: string) => path.replace(/\\/g, "/").replace(/^.*?\/p\//, "/p/");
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
    return { value: { exitCode: 0, stdout: "", stderr: "", isStdoutTruncated: false, isStderrTruncated: false } };
  });
  return { files, runs };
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

test("a new surname study gets a tree with the named person and a gedfire server", async ($, on) => {
  const { files, runs } = folder(on, { "/p/project.json": project({ startingPoint: { person } }) });
  await init($);
  expect(runs[1]).toEqual(["create", "--output", "master.ged", "--name", "Sarah Jane /Ashby/"]);
  expect(JSON.parse(files["/p/.mcp.json"]).mcpServers.gedfire).toEqual({ command: "gedfire", args: ["mcp", "--input", "master.ged"] });
});

test("a name suffix stays after the surname", async ($, on) => {
  const { runs } = folder(on, { "/p/project.json": project({ startingPoint: { person: { ...person, name: "John Ashby Jr." } } }) });
  await init($);
  expect(runs[1]).toContain("John /Ashby/ Jr.");
});

test("a pending import becomes the tree and is marked imported", async ($, on) => {
  const { files, runs } = folder(on, {
    "/p/project.json": project({ importGedcom: { path: "/p/source.ged", status: "pending", importedOn: null } }),
    "/p/source.ged": "0 HEAD\n0 TRLR\n",
  });
  await init($);
  expect(runs[1]).toEqual(["upgrade", "--input", "/p/source.ged", "--output", "master.ged"]);
  const imported = JSON.parse(files["/p/project.json"]).researchTargets.importGedcom;
  expect(imported.status).toBe("imported");
  expect(imported.importedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});

test("a pending GEDZIP is unpacked beside the archive, then its GEDCOM becomes the tree", async ($, on) => {
  const { files, runs } = folder(on, {
    "/p/project.json": project({ importGedcom: { path: "/p/in/family.gdz", status: "pending", importedOn: null } }),
    "/p/in/family.gdz": "zip",
  });
  const report = JSON.stringify(await init($));
  expect(runs[1]).toEqual(["unpack", "--input", "/p/in/family.gdz", "--output-dir", "/p/in"]);
  expect(runs[2]).toEqual(["upgrade", "--input", "/p/in/gedcom.ged", "--output", "master.ged"]);
  expect(report).toContain("media links will not resolve");
  expect(JSON.parse(files["/p/project.json"]).researchTargets.importGedcom.status).toBe("imported");
});

test("a GEDZIP is refused when gedcom.ged is already beside it", async ($, on) => {
  folder(on, {
    "/p/project.json": project({ importGedcom: { path: "/p/in/family.gdz", status: "pending", importedOn: null } }),
    "/p/in/family.gdz": "zip",
    "/p/in/gedcom.ged": "mine",
  });
  expect(JSON.stringify(await init($))).toContain("gedcom.ged already exists");
});

test("an existing tree is never overwritten, and other servers and options are kept", async ($, on) => {
  const config = { mcpServers: { other: { command: "x" }, gedfire: { command: "gedfire", args: ["mcp", "--input", "old/tree.ged", "--policy", "p.json"] } } };
  const { files, runs } = folder(on, { "/p/project.json": project({}), "/p/master.ged": "mine", "/p/.mcp.json": JSON.stringify(config) });
  await init($);
  expect(files["/p/master.ged"]).toBe("mine");
  expect(runs).toEqual([["--version"]]);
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
