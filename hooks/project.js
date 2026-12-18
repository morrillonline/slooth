// What Slooth's mod does with a project folder: reads its research purpose, and merges a pending import into its master
// tree through GedFire's server. There are no Node APIs here; files and servers are reached through $.

// The purpose files of the research-purpose skill.
const PURPOSE_FILES = {
  ancestors: "ancestors.md",
  descendants: "descendants.md",
  surnameStudy: "surname-study.md",
  lineage: "lineage.md",
  question: "question.md",
};

const TREE = "master.ged";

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

function localDate(now) {
  const two = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

// The report GedFire writes for the user about an import.
const IMPORT_REPORT = "import-report.json";

function parseResult(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// GedFire merges the file into the tree through its server, the one way the tree is written: it matches the people
// already there, adds only what the tree lacks, and writes nothing when its own checks fail.
async function importGedcom($, sourcePath) {
  const server = await $.mcp.connect("gedfire");
  if (!server.isConnected) throw new Error(`${sourcePath} was not imported, because the gedfire server is not connected: ${server.message}`);
  const call = await $.mcp.call(server.server, "import_gedcom", { sourcePath, reportPath: IMPORT_REPORT, overwrite: true });
  const text = call.content.filter((block) => block.type === "text").map((block) => block.text).join("");
  const result = call.structuredContent ?? parseResult(text);
  if (call.isError || !result?.success) {
    const why = result?.errors?.length ? result.errors.join("; ") : text.trim();
    throw new Error(`${sourcePath} was not imported, and ${TREE} is unchanged by it: ${why}`);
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

// GedFire reads only inside the tree's folder (4.2.28), so a file from elsewhere is first copied into imports/.
function inside(root, path) {
  const norm = (p) => p.replace(/\\/g, "/").replace(/\/+$/, "").toLowerCase();
  return norm(path).startsWith(norm(root) + "/");
}

async function importable($, root, path) {
  if (inside(root, path)) return path;
  const copy = `${root}/imports/${path.split(/[\\/]/).pop()}`;
  await $.fs.copy(path, copy);
  return copy;
}

// The tree is GedFire's: its server makes an empty master.ged when the session starts (GedFire 4.2.27), and every person
// in it comes by an import or a reviewed changeset. A pending GEDCOM import is merged into it, once.
async function mergeImport($, root) {
  const projectFile = `${root}/project.json`;
  const project = await readJson($, projectFile);
  const targets = project.researchTargets;
  const pending = targets.importGedcom?.status === "pending" ? targets.importGedcom : null;
  if (!pending) return `no file to import; the research adds each person to ${TREE} by a reviewed changeset`;
  if (!(await $.fs.exists(pending.path))) throw new Error(`the file to import does not exist: ${pending.path}`);
  const counts = await importGedcom($, await importable($, root, pending.path));
  targets.importGedcom = { path: pending.path, status: "imported", importedOn: localDate(new Date()) };
  await writeJson($, projectFile, project);
  return describeImport(pending.path, counts);
}

// Whether the project's own .mcp.json lists a gedfire server, which then runs in place of the plugin's.
export async function projectListsGedfire($, root) {
  const file = `${root}/.mcp.json`;
  return (await $.fs.exists(file)) && Boolean((await readJson($, file)).mcpServers?.gedfire);
}

// Returns the report line.
export async function initProject($) {
  return [`tree: ${await mergeImport($, await $.session.root())}`];
}
