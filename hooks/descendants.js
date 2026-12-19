// The Register outline of a descendant study: GedFire lists the descendants (research_brief with generations) and their
// records (get_records), and this numbers them in the Register system, so that no agent numbers a family by hand. It
// writes the numbered outline, as JSON, for the agent that writes the descendants report. It reads the tree only through
// GedFire's server.

const BATCH = 500;
const ROMAN = [["m", 1000], ["cm", 900], ["d", 500], ["cd", 400], ["c", 100], ["xc", 90], ["l", 50], ["xl", 40], ["x", 10], ["ix", 9], ["v", 5], ["iv", 4], ["i", 1]];

export function roman(n) {
  let out = "";
  for (const [letters, value] of ROMAN) for (; n >= value; n -= value) out += letters;
  return out;
}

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

const event = (fact) => (fact ? { date: fact.date ?? null, place: fact.place ?? null } : null);

// The numbered outline. Generation 1 is the ancestor. A person gets a Register number when he or she is the ancestor, or a
// child who is in the study, below the generation limit, and has a family with a child in the study: that family is then
// carried forward under the number. Numbers follow the order of the families, generation by generation. Every child of a
// numbered person is listed, numbered or not, with a lower-case roman numeral in birth order as the tree lists them.
export async function descendantsOutline($, { xref, generations, surnames = [] }) {
  const server = await $.mcp.connect("gedfire");
  if (!server.isConnected) throw new Error(`the gedfire server is not connected: ${server.message}`);
  const scope = { direction: "descendants", count: generations, ...(surnames.length ? { surnames } : {}) };
  const brief = await call($, server.server, "research_brief", { xref, generations: scope });
  const generation = new Map([[xref, 0], ...(brief.generations?.people ?? []).map((p) => [p.xref, p.generation])]);
  const people = new Map((await records($, server.server, [...generation.keys()], ["name", "sex", "birth", "death", "familiesAsSpouse"]))
    .filter((p) => p.recordType === "person").map((p) => [p.xref, p]));
  if (!people.has(xref)) throw new Error(`${xref} is not a person in the tree`);
  const familyXrefs = [...new Set([...people.values()].flatMap((p) => (p.familiesAsSpouse ?? []).map((f) => f.xref)))];
  const couples = new Map((familyXrefs.length ? await records($, server.server, familyXrefs, ["husband", "wife"]) : []).map((f) => [f.xref, f]));

  const inStudy = (child) => generation.has(child.xref);
  const carried = (x) => generation.has(x) && generation.get(x) < generations &&
    (people.get(x)?.familiesAsSpouse ?? []).some((f) => (f.children ?? []).some(inStudy));

  const number = new Map([[xref, 1]]);
  const line = new Map([[xref, []]]);
  const queue = [xref];
  const outline = [];
  while (queue.length) {
    const x = queue.shift();
    const p = people.get(x);
    const families = (p.familiesAsSpouse ?? []).map((f) => {
      const couple = couples.get(f.xref);
      const spouse = [couple?.husband, couple?.wife].find((s) => s?.xref && s.xref !== x);
      const children = (f.children ?? []).map((c, i) => {
        if (carried(c.xref) && !number.has(c.xref)) {
          number.set(c.xref, number.size + 1);
          line.set(c.xref, [...line.get(x), { xref: x, name: p.name, generation: generation.get(x) + 1 }]);
          queue.push(c.xref);
        }
        return { xref: c.xref, name: c.name, birthYear: c.birthYear ?? null, roman: roman(i + 1), number: number.get(c.xref) ?? null, inStudy: inStudy(c) };
      });
      return { xref: f.xref, spouse: spouse ? { xref: spouse.xref, name: f.spouseName ?? null } : null, marriage: event(f.marriage), children };
    });
    outline.push({
      number: number.get(x), xref: x, name: p.name, sex: p.sex ?? null, generation: generation.get(x) + 1,
      line: line.get(x), birth: event(p.birth), death: event(p.death), families,
    });
  }
  return { root: xref, generations, surnames, people: outline };
}

// Writes the outline to research-reports/<folder>/register-outline.json and returns its path and a count.
export async function writeDescendantsOutline($, { xref, generations, surnames = [], folder }) {
  if (!/^@[^@]+@$/.test(String(xref))) throw new Error(`xref must be a person's xref such as "@I1@", not ${JSON.stringify(xref)}`);
  if (!Number.isInteger(generations) || generations < 1 || generations > 30) throw new Error("generations must be a whole number from 1 to 30");
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(String(folder))) throw new Error(`folder must be one folder name of letters, digits, dot, dash or underscore, not ${JSON.stringify(folder)}`);
  if (!Array.isArray(surnames) || surnames.some((s) => typeof s !== "string" || !s.trim())) throw new Error("surnames must be an array of surnames, or left out");
  const data = await descendantsOutline($, { xref, generations, surnames });
  const path = `${await $.session.root()}/research-reports/${folder}/register-outline.json`;
  await $.fs.write(path, JSON.stringify(data, null, 2));
  return `${path} (${data.people.length} numbered people)`;
}
