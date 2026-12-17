// What Slooth's mod does with a project folder: reads its research purpose, creates its master tree, merges a pending
// import into it and registers the GedFire MCP server for it. There are no Node APIs here; files and commands are reached through $.

// The purpose files of the research-purpose skill.
const PURPOSE_FILES = {
  ancestors: "ancestors.md",
  descendants: "descendants.md",
  surnameStudy: "surname-study.md",
  lineage: "lineage.md",
  question: "question.md",
};

const TREE = "master.ged";
const NAME_SUFFIX = /^(jr|sr|ii|iii|iv)\.?$/i;
// A large GEDCOM can take longer to upgrade than $.process.run's default of 30 seconds.
const GEDFIRE_TIMEOUT_MS = 600000;

async function readJson($, file) {
  return JSON.parse((await $.fs.read(file)).replace(/^﻿/, ""));
}

async function writeJson($, file, value) {
  await $.fs.write(file, JSON.stringify(value, null, 2) + "\n");
}

// The project's purpose and the name of its purpose file. A folder with no project.json throws an error with code
// "NO_PROJECT", because the project has not been set up yet.
export async function readPurpose($) {
  const file = `${await $.session.root()}/project.json`;
  if (!(await $.fs.exists(file))) {
    throw Object.assign(new Error(`no project file at ${file}: run the slooth:setup skill first`), { code: "NO_PROJECT" });
  }
  const purpose = (await readJson($, file))?.researchTargets?.purpose;
  if (!Object.hasOwn(PURPOSE_FILES, purpose)) {
    throw new Error(`researchTargets.purpose "${purpose}" is not one of ${Object.keys(PURPOSE_FILES).join(", ")}`);
  }
  return { purpose, fileName: PURPOSE_FILES[purpose] };
}

async function runGedfire($, args, cwd) {
  let result;
  try {
    result = await $.process.run(["gedfire", ...args], { cwd, timeoutMs: GEDFIRE_TIMEOUT_MS });
  } catch (e) {
    throw new Error(`the gedfire command could not run; check that GedFire is installed (${e.message})`);
  }
  if (result.exitCode !== 0) throw new Error(`gedfire ${args[0]} failed: ${(result.stderr || result.stdout).trim()}`);
}

// A name written first middle last, in GEDCOM form: "John Paul /Ashby/ Jr.".
function gedcomName(name) {
  const words = name.trim().split(/\s+/);
  const suffix = words.length > 2 && NAME_SUFFIX.test(words[words.length - 1]) ? words.pop() : "";
  if (words.length === 1) return words[0];
  const surname = words.pop();
  return [...words, `/${surname}/`, suffix].filter(Boolean).join(" ");
}

// The person the project names first for its kind of research, whose record starts an empty tree.
function firstPerson(targets) {
  const named = {
    ancestors: targets.startingPoint?.person,
    surnameStudy: targets.startingPoint?.person,
    descendants: targets.ancestor,
    lineage: targets.ancestor,
    question: targets.question?.about,
  };
  const person = named[targets.purpose];
  if (!person?.name) throw new Error("project.json names no person to start the tree with: run setup again and name one");
  return person;
}

function localDate(now) {
  const two = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

// The arguments of an import, kept in setup's own folder, which git ignores; and the report GedFire writes for the user.
const IMPORT_ARGS = ".slooth/import.json";
const IMPORT_REPORT = "import-report.json";

function parseResult(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// GedFire merges the file into the tree: it matches the people already there, adds only what the tree lacks, and writes
// nothing when its own checks fail. It never writes beside the source file.
async function importGedcom($, root, sourcePath) {
  await $.fs.write(`${root}/${IMPORT_ARGS}`, JSON.stringify({ sourcePath, reportPath: IMPORT_REPORT, overwrite: true }) + "\n");
  let run;
  try {
    run = await $.process.run(["gedfire", "tools", "call", "import_gedcom", "--input", TREE, "--args", IMPORT_ARGS], { cwd: root, timeoutMs: GEDFIRE_TIMEOUT_MS });
  } catch (e) {
    throw new Error(`the gedfire command could not run; check that GedFire is installed (${e.message})`);
  }
  const result = parseResult(run.stdout);
  if (run.exitCode !== 0 || !result?.success) {
    const why = result?.errors?.length ? result.errors.join("; ") : (run.stderr || run.stdout).trim();
    throw new Error(`${sourcePath} was not imported, and ${TREE} is unchanged by it: ${why} (importing needs GedFire 4.2.17 or later)`);
  }
  return result.counts;
}

// What the user needs to hear about an import, in one line.
function describeImport(sourcePath, counts) {
  const parts = [`${counts.newPeople} new ${counts.newPeople === 1 ? "person" : "people"}`, `${counts.matchedPeople} already in the tree`];
  const leftOut = counts.ambiguousPeople + counts.heldPeople;
  if (leftOut) parts.push(`${leftOut} left out because GedFire could not tell for certain who they are`);
  if (counts.conflictingPeople) parts.push(`${counts.conflictingPeople} with facts that differ from the tree's, which were kept`);
  if (counts.filesMissing) parts.push(`${counts.filesMissing} media files not found`);
  return `imported ${sourcePath} into ${TREE}: ${parts.join(", ")}; details in ${IMPORT_REPORT}`;
}

// Never overwrites the tree: it is kept when it exists, else seeded with the one person the project names first. A
// pending GEDCOM import is then merged into it, once.
async function createTree($, root) {
  const projectFile = `${root}/project.json`;
  const project = await readJson($, projectFile);
  const targets = project.researchTargets;
  const pending = targets.importGedcom?.status === "pending" ? targets.importGedcom : null;
  if (pending && !(await $.fs.exists(pending.path))) throw new Error(`the file to import does not exist: ${pending.path}`);

  const existed = await $.fs.exists(`${root}/${TREE}`);
  let report = `kept the existing ${TREE}`;
  let seed = null;
  if (!existed) {
    seed = firstPerson(targets);
    await runGedfire($, ["create", "--output", TREE, "--name", gedcomName(seed.name)], root);
    report = `created ${TREE} with ${seed.name}`;
  }
  if (!pending) return report;

  const counts = await importGedcom($, root, pending.path);
  targets.importGedcom = { path: pending.path, status: "imported", importedOn: localDate(new Date()) };
  await writeJson($, projectFile, project);
  const imported = describeImport(pending.path, counts);
  // A tree just made holds only its first person, so no match means the file does not name them as the user did.
  const unmatched = seed && counts.matchedPeople === 0 ? `; ${seed.name} was not found in the file, so stands in the tree as a separate person` : "";
  return `${report}; ${imported}${unmatched}`;
}

// Whether the project's own .mcp.json lists a gedfire server, which then runs in place of the plugin's.
export async function projectListsGedfire($, root) {
  const file = `${root}/.mcp.json`;
  return (await $.fs.exists(file)) && Boolean((await readJson($, file)).mcpServers?.gedfire);
}

// The plugin's own gedfire server runs on master.ged, and is held back until the tree exists (register.js); connecting it
// here lets this session use the tree at once. A project that lists its own gedfire server keeps it, pointed at the tree,
// with its other servers and GedFire options.
async function connectServer($, root) {
  if (!(await projectListsGedfire($, root))) {
    const result = await $.mcp.connect("gedfire");
    return result.isConnected ? "connected the gedfire server to master.ged" : `the gedfire server did not connect: ${result.message}`;
  }
  const file = `${root}/.mcp.json`;
  const config = await readJson($, file);
  const server = config.mcpServers.gedfire;
  const at = Array.isArray(server.args) ? server.args.indexOf("--input") : -1;
  if (at < 0 || at + 1 >= server.args.length) throw new Error(`${file}: the gedfire server has no --input argument; fix or remove that entry`);
  const slashed = (path) => path.replace(/\\/g, "/").replace(/^\.\//, "");
  if ([TREE, `${slashed(root)}/${TREE}`].includes(slashed(server.args[at + 1]))) return "the gedfire server in .mcp.json already uses master.ged";
  server.args[at + 1] = TREE;
  await writeJson($, file, config);
  return "pointed the gedfire server in .mcp.json at master.ged";
}

// Returns the two report lines.
export async function initProject($) {
  const root = await $.session.root();
  await runGedfire($, ["--version"], root);
  return [`tree: ${await createTree($, root)}`, `mcp: ${await connectServer($, root)}`];
}
