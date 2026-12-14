// What Slooth's mod does with a project folder: reads its research purpose, and creates its master tree and registers
// the GedFire MCP server for it. There are no Node APIs here; files and commands are reached through $.

// The purpose files of the research-purpose skill.
const PURPOSE_FILES = {
  ancestors: "ancestors.md",
  descendants: "descendants.md",
  surnameStudy: "surname-study.md",
  lineage: "lineage.md",
  question: "question.md",
};

const TREE = "master.ged";
// The GEDCOM that `gedfire unpack` writes from a GEDZIP archive.
const UNPACKED = "gedcom.ged";
const GEDZIP = /\.(gdz|gedzip)$/i;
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

// Never overwrites the tree: it is kept when it exists, otherwise made from a pending GEDCOM import, or seeded with
// the one person the project names first.
async function createTree($, root) {
  const projectFile = `${root}/project.json`;
  const project = await readJson($, projectFile);
  const targets = project.researchTargets;
  const pending = targets.importGedcom?.status === "pending" ? targets.importGedcom : null;
  if (await $.fs.exists(`${root}/${TREE}`)) {
    return `kept the existing ${TREE}` + (pending ? `; ${pending.path} was NOT imported, because merging into a tree is not supported yet` : "");
  }
  if (pending) {
    if (!(await $.fs.exists(pending.path))) throw new Error(`the file to import does not exist: ${pending.path}`);
    const zipped = GEDZIP.test(pending.path);
    let source = pending.path;
    if (zipped) {
      // Unpacked in place, beside the archive: the project folder gets no copy of the GEDCOM file or the media.
      const folder = pending.path.replace(/[\\/][^\\/]*$/, "");
      source = `${folder}/${UNPACKED}`;
      if (await $.fs.exists(source)) throw new Error(`${source} already exists: move it away, then run setup again`);
      await runGedfire($, ["unpack", "--input", pending.path, "--output-dir", folder], root);
    }
    await runGedfire($, ["upgrade", "--input", source, "--output", TREE], root);
    targets.importGedcom = { path: pending.path, status: "imported", importedOn: localDate(new Date()) };
    await writeJson($, projectFile, project);
    return `imported ${pending.path} into ${TREE}` + (zipped ? `; it was unpacked beside the archive, so its media is not beside ${TREE} and the tree's media links will not resolve` : "");
  }
  const person = firstPerson(targets);
  await runGedfire($, ["create", "--output", TREE, "--name", gedcomName(person.name)], root);
  return `created ${TREE} with ${person.name}`;
}

// .mcp.json gets a "gedfire" server on the tree; other servers and other GedFire options are kept.
async function registerServer($, root) {
  const file = `${root}/.mcp.json`;
  const config = (await $.fs.exists(file)) ? await readJson($, file) : {};
  config.mcpServers ??= {};
  const server = config.mcpServers.gedfire;
  if (!server) {
    config.mcpServers.gedfire = { command: "gedfire", args: ["mcp", "--input", TREE] };
    await writeJson($, file, config);
    return "added the gedfire server to .mcp.json";
  }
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
  return [`tree: ${await createTree($, root)}`, `mcp: ${await registerServer($, root)}`];
}
