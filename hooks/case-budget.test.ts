import { expect, test } from "claude-code/testing";
import { CASE_MAX, CASE_MIN, RECORDS_IN_HAND, caseBudget } from "./case-budget.js";

const card = (cardType: string, score: number) => ({ cardType, nominalPoints: 3, score });
const relative = (xref: string, relation: string, cards: object[], suppressedCards: object[] = []) =>
  ({ xref, name: `Person ${xref}`, relation, cards, suppressedCards });

// Ezra Holt has two cards; his household has three relatives with cards, one without, and one card GedFire withheld.
const brief = (household: object[] = [
  relative("@I2@", "spouse", [card("Enrich person", 9)]),
  relative("@I3@", "child", [card("New spouse", 10), card("Biography", 8)]),
  relative("@I4@", "child", [], [{ xref: "@I4@", name: "Person @I4@", cardType: "New child", reason: "out of study scope" }]),
  relative("@I5@", "parent", [card("Biography", 13)]),
], gaps = [card("Enrich person", 8), card("Biography", 8)]) =>
  ({ xref: "@I1@", person: { name: "Ezra Holt" }, gaps, household, suppressedCards: [] });

test("the goal gets at least a third and each relative a share by points", () => {
  const b = caseBudget(brief());
  expect(b.goal).toEqual({ cards: [{ cardType: "Enrich person", points: 8 }, { cardType: "Biography", points: 8 }], points: 16, steps: 33 });
  expect(b.family.people.map((p) => p.xref)).toEqual(["@I2@", "@I3@", "@I5@"]);
  expect(b.family.points).toBe(40);
  expect(b.family.people.map((p) => p.steps)).toEqual([15, 30, 22]);
  expect(b.totalSteps).toBe(CASE_MAX);
  expect(b.suppressed).toEqual([{ xref: "@I4@", name: "Person @I4@", cardType: "New child", reason: "out of study scope" }]);
});

test("the researcher's lines carry every family card and one budget for all of them", () => {
  const lines = caseBudget(brief()).researcher.split("\n");
  expect(lines[0]).toBe("GOAL (16 points, 33 steps): Ezra Holt (@I1@): Enrich person 8, Biography 8.");
  expect(lines[1]).toContain("FAMILY (40 points, 67 steps)");
  expect(lines).toContain("- 30 steps: child, Person @I3@ (@I3@): New spouse 10, Biography 8");
  expect(lines.at(-1)).toContain(`BUDGET: 100 steps for every researcher together, and up to ${RECORDS_IN_HAND} more`);
  expect(lines.at(-1)).toContain("never search a captured card");
});

test("a large household is held to the case's ceiling, after the goal", () => {
  const many = Array.from({ length: 15 }, (_, i) => relative(`@I${i + 10}@`, "child", [card("Enrich person", 8)]));
  const b = caseBudget(brief(many));
  expect(b.goal.steps).toBeLessThan(b.family.steps);
  expect(b.family.people).toHaveLength(15);
});

test("a list's card types make the goal, and the subject's other cards join the family", () => {
  const b = caseBudget(brief([], [card("Enrich person", 8), card("Biography", 8), card("New spouse", 10)]), { goalCardTypes: ["Biography", "Enrich person"] });
  expect(b.goal.points).toBe(16);
  expect(b.family.people).toEqual([{ xref: "@I1@", name: "Ezra Holt", relation: "subject, beyond the goal", cards: [{ cardType: "New spouse", points: 10 }], steps: 38 }]);
  expect([b.goal.steps, b.family.steps]).toEqual([62, 38]);
});

test("a purpose that keeps the case to its question gets no family steps and no family lines", () => {
  const b = caseBudget(brief(), { followFamily: false });
  expect(b.family).toEqual({ people: [], points: 0, steps: 0 });
  expect(b.researcher).not.toContain("FAMILY");
  expect(b.arithmetic[2]).toContain("not followed");
});

test("a small case still gets the floor", () => {
  expect(caseBudget(brief([], [card("Enrich person", 1)])).goal.steps).toBe(CASE_MIN);
});
