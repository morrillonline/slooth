import { expect, test } from "claude-code/testing";
import { numberNotes } from "./notes.js";

const report = [
  "# Report",
  "",
  "Ezra came in 1766.[^lancaster] His will names him.[^will] Lancaster says so again.[^lancaster]",
  "",
  "## Notes",
  "",
  "[^will]: Worcester Co. Probate Records, 212:40. [F-1]",
  "[^spare]: A note no text uses.",
  "[^lancaster]: Daniel Lancaster, *History of Gilmanton* (1845), 71. [F-2]",
  "",
].join("\n");

test("notes are numbered by first use, each key keeps its number, and the notes become a numbered list", () => {
  const { text, count, unused } = numberNotes(report);
  expect(count).toBe(2);
  expect(text).toContain("Ezra came in 1766.<sup>1</sup> His will names him.<sup>2</sup> Lancaster says so again.<sup>1</sup>");
  expect(text).toContain("## Notes\n\n1. Daniel Lancaster, *History of Gilmanton* (1845), 71. [F-2]\n2. Worcester Co. Probate Records, 212:40. [F-1]\n");
  expect(text).not.toContain("[^");
  expect(unused).toEqual(["spare"]);
});

test("a report with no Notes heading gets one at the end", () => {
  const { text } = numberNotes("He came.[^a]\n\n[^a]: A source.\n");
  expect(text).toBe("He came.<sup>1</sup>\n\n## Notes\n\n1. A source.\n");
});

test("a key with no note, or a note given twice, is refused", () => {
  expect(() => numberNotes("He came.[^a] He left.[^b]\n\n[^a]: A source.\n")).toThrow("no note for [^b]");
  expect(() => numberNotes("He came.[^a]\n\n[^a]: One.\n[^a]: Two.\n")).toThrow("more than one note for [^a]");
});

test("a report already numbered is left as it is", () => {
  const done = "He came.<sup>1</sup>\n\n## Notes\n\n1. A source.\n";
  expect(numberNotes(done)).toEqual({ text: done, count: 0, unused: [] });
});
