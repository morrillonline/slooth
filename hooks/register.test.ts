import { expect, test } from "claude-code/testing";

const COUNTS = { matchedPeople: 1, newPeople: 2, ambiguousPeople: 0, heldPeople: 0, conflictingPeople: 0, filesMissing: 0 };

// A project folder /p in memory: `files` holds its files by path, and `calls` records each call to GedFire's server.
// `imports` is what GedFire answers to an import; `answers` holds what other tools answer, by tool name, as a value or a
// function of the call's arguments. `connected: false` is a server that did not start. A plugin file is at /plugin/.
function folder(on, files: Record<string, string>, { connected = true, imports = { success: true, errors: [] as string[], counts: COUNTS }, answers = {} as Record<string, unknown> } = {}) {
  const calls: { server: string; tool: string; args: Record<string, unknown> }[] = [];
  const at = (path: string) => {
    const p = path.replace(/\\/g, "/");
    return p.includes("/p/") ? p.replace(/^.*?\/p\//, "/p/") : p.replace(/^.*\/skills\//, "/plugin/skills/");
  };
  on("mcp.connect", () => ({ value: connected ? { isConnected: true, server: "plugin:slooth:gedfire" } : { isConnected: false, reason: "failed", message: "Connection closed" } }));
  on("mcp.call", ($, e) => {
    calls.push(e);
    const answer = answers[e.tool];
    const value = answer === undefined ? imports : typeof answer === "function" ? answer(e.args) : answer;
    return { value: { content: [{ type: "text", text: JSON.stringify(value) }], isError: answer === undefined && !imports.success } };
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

// A starting person, @I1@, whose parents @I2@ and @I3@ are in the tree; her birth cites a record at QUAY 3.
const PEDIGREE_RECORDS: Record<string, object> = {
  "@I1@": { recordType: "person", xref: "@I1@", name: "Ann </script> Kelly", sex: "F", birth: { date: "3 SEP 1900", place: "Boston", citations: [{ quay: 3 }, { quay: null }] }, death: null, familyAsChild: { xref: "@F1@" } },
  "@I2@": { recordType: "person", xref: "@I2@", name: "John Kelly", sex: "M", birth: { date: "1870", citations: [] }, death: null, familyAsChild: null },
  "@I3@": { recordType: "person", xref: "@I3@", name: "Mary Byrne", sex: "F", birth: null, death: null, familyAsChild: null },
  "@F1@": { recordType: "family", xref: "@F1@", husband: { xref: "@I2@" }, wife: { xref: "@I3@" } },
};
const pedigreeAnswers = {
  research_brief: { generations: { people: [{ xref: "@I2@", generation: 1 }, { xref: "@I3@", generation: 1 }] } },
  get_records: (args) => ({ records: args.xrefs.map((x: string) => PEDIGREE_RECORDS[x]) }),
};
const chartData = (html: string) => JSON.parse(html.match(/var DATA = (.*);/)[1]);
const pedigree = ($, args) => $.tool.call({ tool: "mcp__slooth__pedigree_chart", ...args });

test("the pedigree chart is written from GedFire's records into the chart page, with each parent link's evidence", async ($, on) => {
  const { files, calls } = folder(on, { "/plugin/skills/research-purpose/assets/pedigree.html": "<script>var DATA = /*PEDIGREE_DATA*/null;</script>" }, { answers: pedigreeAnswers });
  const { result } = await pedigree($, { xref: "@I1@", generations: 2, folder: "ann-ancestors" });
  expect(result).toBe("/p/research-reports/ann-ancestors/pedigree.html");
  expect(calls[0].args).toEqual({ xref: "@I1@", generations: { direction: "ancestors", count: 2 } });
  const html = files["/p/research-reports/ann-ancestors/pedigree.html"];
  expect(html).not.toContain("</script> Kelly");
  const data = chartData(html);
  expect(data.people["@I1@"]).toMatchObject({ name: "Ann </script> Kelly", generation: 0, birthQuay: 3, father: "@I2@", mother: "@I3@", birth: { date: "3 SEP 1900", place: "Boston" } });
  expect(data.people["@I2@"]).toMatchObject({ generation: 1, birthQuay: 0, father: null, mother: null });
});

test("the pedigree chart refuses a folder outside research-reports/", async ($, on) => {
  const { files } = folder(on, {}, { answers: pedigreeAnswers });
  expect(JSON.stringify(await pedigree($, { xref: "@I1@", generations: 2, folder: "../elsewhere" }))).toContain("folder must be one folder name");
  expect(Object.keys(files)).toEqual([]);
});

// An ancestor, @I1@, and his wife @I2@ (@F1@) have two children: @I3@, who married @I6@ (@F2@) and had @I5@, and @I4@,
// who has no family.
const OUTLINE_RECORDS: Record<string, object> = {
  "@I1@": { recordType: "person", xref: "@I1@", name: "Ezra Holt", sex: "M", birth: { date: "1712" }, death: null, familiesAsSpouse: [
    { xref: "@F1@", spouseName: "Ann Lane", marriage: { date: "1738", place: "Andover" }, children: [{ xref: "@I3@", name: "Asa Holt", birthYear: 1739 }, { xref: "@I4@", name: "Ruth Holt", birthYear: 1742 }] }] },
  "@I3@": { recordType: "person", xref: "@I3@", name: "Asa Holt", sex: "M", birth: null, death: null, familiesAsSpouse: [
    { xref: "@F2@", spouseName: "Lucy Abbot", marriage: null, children: [{ xref: "@I5@", name: "Asa Holt", birthYear: 1765 }] }] },
  "@I4@": { recordType: "person", xref: "@I4@", name: "Ruth Holt", sex: "F", birth: null, death: null, familiesAsSpouse: [] },
  "@I5@": { recordType: "person", xref: "@I5@", name: "Asa Holt", sex: "M", birth: null, death: null, familiesAsSpouse: [] },
  "@F1@": { recordType: "family", xref: "@F1@", husband: { xref: "@I1@" }, wife: { xref: "@I2@" } },
  "@F2@": { recordType: "family", xref: "@F2@", husband: { xref: "@I3@" }, wife: { xref: "@I6@" } },
};
const outlineAnswers = {
  research_brief: { generations: { people: [{ xref: "@I3@", generation: 1 }, { xref: "@I4@", generation: 1 }, { xref: "@I5@", generation: 2 }] } },
  get_records: (args) => ({ records: args.xrefs.map((x: string) => OUTLINE_RECORDS[x]) }),
};
const outline = ($, args) => $.tool.call({ tool: "mcp__slooth__descendants_outline", ...args });

test("the descendants outline numbers the carried-forward families in the Register system and lists every child", async ($, on) => {
  const { files, calls } = folder(on, {}, { answers: outlineAnswers });
  const { result } = await outline($, { xref: "@I1@", generations: 2, surnames: ["Holt"], folder: "ezra-holt-descendants" });
  expect(result).toBe("/p/research-reports/ezra-holt-descendants/register-outline.json (2 numbered people)");
  expect(calls[0].args).toEqual({ xref: "@I1@", generations: { direction: "descendants", count: 2, surnames: ["Holt"] } });
  const data = JSON.parse(files["/p/research-reports/ezra-holt-descendants/register-outline.json"]);
  expect(data.people.map((p) => [p.number, p.xref, p.generation])).toEqual([[1, "@I1@", 1], [2, "@I3@", 2]]);
  expect(data.people[0].families[0]).toMatchObject({ spouse: { xref: "@I2@", name: "Ann Lane" }, marriage: { date: "1738", place: "Andover" } });
  expect(data.people[0].families[0].children.map((c) => [c.roman, c.number])).toEqual([["i", 2], ["ii", null]]);
  expect(data.people[1].line).toEqual([{ xref: "@I1@", name: "Ezra Holt", generation: 1 }]);
  expect(data.people[1].families[0].children).toEqual([{ xref: "@I5@", name: "Asa Holt", birthYear: 1765, roman: "i", number: null, inStudy: true }]);
});

test("the descendants outline refuses a folder outside research-reports/", async ($, on) => {
  const { files } = folder(on, {}, { answers: outlineAnswers });
  expect(JSON.stringify(await outline($, { xref: "@I1@", generations: 2, folder: "../elsewhere" }))).toContain("folder must be one folder name");
  expect(Object.keys(files)).toEqual([]);
});

test("the case budget reads the household brief in the purpose's scope and returns the researcher's lines", async ($, on) => {
  const brief = { xref: "@I1@", person: { name: "Ezra Holt" }, gaps: [{ cardType: "Biography", score: 8 }],
    household: [{ xref: "@I3@", name: "Asa Holt", relation: "child", cards: [{ cardType: "New spouse", score: 10 }], suppressedCards: [] }] };
  const { calls } = folder(on, {}, { answers: { research_brief: brief } });
  const { result } = await $.tool.call({ tool: "mcp__slooth__case_budget", xref: "@I1@", followFamily: true, studySurnames: ["Holt"] });
  expect(calls[0]).toMatchObject({ tool: "research_brief", args: { xref: "@I1@", household: true, studySurnames: ["Holt"] } });
  const budget = JSON.parse(result);
  expect([budget.goal.steps, budget.family.steps, budget.totalSteps]).toEqual([40, 50, 90]);
  expect(budget.researcher).toContain("- 50 steps: child, Asa Holt (@I3@): New spouse 10");
});

test("the notes tool numbers a report in its folder and refuses a folder outside research-reports/", async ($, on) => {
  const { files } = folder(on, { "/p/research-reports/ezra-holt-1748-1823-01/report.md": "He came.[^a]\n\n## Notes\n\n[^a]: A source.\n" });
  const { result } = await $.tool.call({ tool: "mcp__slooth__number_notes", folder: "ezra-holt-1748-1823-01" });
  expect(result).toBe("/p/research-reports/ezra-holt-1748-1823-01/report.md: 1 note numbered");
  expect(files["/p/research-reports/ezra-holt-1748-1823-01/report.md"]).toBe("He came.<sup>1</sup>\n\n## Notes\n\n1. A source.\n");
  expect(JSON.stringify(await $.tool.call({ tool: "mcp__slooth__number_notes", folder: "../elsewhere" }))).toContain("folder must be one folder name");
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
