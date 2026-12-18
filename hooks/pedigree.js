// The pedigree chart of an ancestor study: GedFire lists the ancestors (research_brief with generations) and their
// records (get_records), and this writes them into the chart page, one self-contained HTML file the owner opens in a
// browser. It reads the tree only through GedFire's server.

const TEMPLATE = "skills/research-purpose/assets/pedigree.html";
const PLACEHOLDER = "/*PEDIGREE_DATA*/null";
const BATCH = 500;

async function call($, server, tool, args) {
  const answer = await $.mcp.call(server, tool, args);
  const text = answer.content.filter((block) => block.type === "text").map((block) => block.text).join("");
  if (answer.isError) throw new Error(`GedFire's ${tool} failed: ${text.trim()}`);
  return answer.structuredContent ?? JSON.parse(text);
}

async function records($, server, xrefs, fields) {
  const out = [];
  for (let i = 0; i < xrefs.length; i += BATCH) {
    out.push(...(await call($, server, "get_records", { xrefs: xrefs.slice(i, i + BATCH), fields })).records);
  }
  return out;
}

// The grade of a fact's best citation: 0 when it has none, or none with a QUAY.
function bestQuay(fact) {
  return Math.max(0, ...(fact?.citations ?? []).map((c) => (Number.isInteger(c.quay) ? c.quay : 0)));
}

const event = (fact) => (fact ? { date: fact.date ?? null, place: fact.place ?? null } : null);

// Each person of the chart: name, birth, death, the parents' xrefs, the best QUAY of the birth (the record that usually
// names the parents), and the generation (0 for the starting person).
export async function pedigreeData($, xref, count) {
  const server = await $.mcp.connect("gedfire");
  if (!server.isConnected) throw new Error(`the gedfire server is not connected: ${server.message}`);
  const brief = await call($, server.server, "research_brief", { xref, generations: { direction: "ancestors", count } });
  const generation = new Map([[xref, 0], ...(brief.generations?.people ?? []).map((p) => [p.xref, p.generation])]);
  const people = await records($, server.server, [...generation.keys()], ["name", "sex", "birth", "death", "familyAsChild"]);
  const families = [...new Set(people.map((p) => p.familyAsChild?.xref).filter(Boolean))];
  const parents = new Map((families.length ? await records($, server.server, families, ["husband", "wife"]) : []).map((f) => [f.xref, f]));
  const chart = {};
  for (const p of people) {
    if (p.recordType !== "person") continue;
    const family = parents.get(p.familyAsChild?.xref);
    chart[p.xref] = {
      name: p.name, sex: p.sex, generation: generation.get(p.xref),
      birth: event(p.birth), death: event(p.death), birthQuay: bestQuay(p.birth),
      father: family?.husband?.xref ?? null, mother: family?.wife?.xref ?? null,
    };
  }
  return { root: xref, generations: count, people: chart };
}

// Writes the chart to research-reports/<folder>/pedigree.html and returns its path.
export async function writePedigree($, { xref, generations, folder }) {
  if (!/^@[^@]+@$/.test(String(xref))) throw new Error(`xref must be a person's xref such as "@I1@", not ${JSON.stringify(xref)}`);
  if (!Number.isInteger(generations) || generations < 1 || generations > 30) throw new Error("generations must be a whole number from 1 to 30");
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(String(folder))) throw new Error(`folder must be one folder name of letters, digits, dot, dash or underscore, not ${JSON.stringify(folder)}`);
  const data = await pedigreeData($, xref, generations);
  if (!data.people[xref]) throw new Error(`${xref} is not a person in the tree`);
  const template = await $.fs.read(`${$.plugin.root}/${TEMPLATE}`);
  if (!template.includes(PLACEHOLDER)) throw new Error(`${TEMPLATE} has no ${PLACEHOLDER} placeholder`);
  // "<" is escaped so that no name can close the script element that holds the data.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  const path = `${await $.session.root()}/research-reports/${folder}/pedigree.html`;
  await $.fs.write(path, template.replace(PLACEHOLDER, () => json));
  return path;
}
