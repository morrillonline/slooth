// Numbers a research report's notes. The writer marks each note in the text with a short key, [^lancaster], and writes the
// note once anywhere as a line "[^lancaster]: <citation>". This numbers the keys in the order the text first uses them,
// puts <sup>n</sup> in the text, and writes the notes as a numbered list under "## Notes", which every viewer shows one
// note to a line. It refuses a report with a key that has no note, or a note given twice, and drops a note never used.

const KEY = "[A-Za-z0-9][A-Za-z0-9._-]*";
const DEFINITION = new RegExp(`^\\[\\^(${KEY})\\]:[ \\t]*(.*)$`, "gm");
const CALL = new RegExp(`\\[\\^(${KEY})\\](?!:)`, "g");
const HEADING = /^## Notes[ \t]*$/m;

export function numberNotes(text) {
  const notes = new Map();
  const duplicates = [];
  for (const [, key, note] of String(text).matchAll(DEFINITION)) {
    if (notes.has(key)) duplicates.push(key);
    notes.set(key, note.trim());
  }
  const body = String(text).replace(DEFINITION, "");

  const order = [];
  for (const [, key] of body.matchAll(CALL)) if (!order.includes(key)) order.push(key);
  const missing = order.filter((key) => !notes.has(key));
  if (duplicates.length || missing.length) {
    const problems = [
      ...(missing.length ? [`no note for ${missing.map((k) => `[^${k}]`).join(", ")}`] : []),
      ...(duplicates.length ? [`more than one note for ${[...new Set(duplicates)].map((k) => `[^${k}]`).join(", ")}`] : []),
    ];
    throw new Error(`the report's notes cannot be numbered: ${problems.join("; ")}`);
  }

  const number = new Map(order.map((key, i) => [key, i + 1]));
  const numbered = body.replace(CALL, (_, key) => `<sup>${number.get(key)}</sup>`);
  const list = order.map((key, i) => `${i + 1}. ${notes.get(key)}`).join("\n");
  const unused = [...notes.keys()].filter((key) => !number.has(key));

  const tidy = (s) => s.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n").trimEnd();
  const out = HEADING.test(numbered)
    ? numbered.replace(HEADING, `## Notes\n\n${list}\n`)
    : `${numbered.trimEnd()}\n\n## Notes\n\n${list}\n`;
  return { text: order.length ? `${tidy(out)}\n` : String(text), count: order.length, unused };
}

// Numbers the notes of research-reports/<folder>/report.md in place and says what it did.
export async function numberReportNotes($, { folder }) {
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(String(folder))) throw new Error(`folder must be one folder name of letters, digits, dot, dash or underscore, not ${JSON.stringify(folder)}`);
  const path = `${await $.session.root()}/research-reports/${folder}/report.md`;
  if (!(await $.fs.exists(path))) throw new Error(`${path} does not exist`);
  const { text, count, unused } = numberNotes(await $.fs.read(path));
  if (!count) return `${path}: no keyed notes ([^key]) to number`;
  await $.fs.write(path, text);
  return `${path}: ${count} ${count === 1 ? "note" : "notes"} numbered` + (unused.length ? `; dropped, never used: ${unused.map((k) => `[^${k}]`).join(", ")}` : "");
}
