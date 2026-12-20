// The budget of one case, computed from GedFire's research_brief by the rules of casework's budget.md, so that no agent
// sizes a case or drops its household by hand. It returns the goal's cards, the family's cards, the steps for each with
// the arithmetic, and the lines to give the first researcher unchanged. It reads the tree only through GedFire's server.

// The budget's numbers come from casework's budget.md. They are tuned to the agents of late 2026 and are not principles:
// revisit them, with budget.md, as agents improve.
export const STEPS_PER_POINT = 5;
export const GOAL_MIN = 10;
export const GOAL_MAX = 60;
export const STEPS_PER_RELATIVE = 6;
export const CASE_MAX = 100;
export const RECORDS_IN_HAND = 10;

const cardOf = (c) => ({ cardType: c.cardType, points: c.score ?? c.nominalPoints ?? 0 });
const sum = (cards) => cards.reduce((total, c) => total + c.points, 0);
const listed = (cards) => cards.map((c) => `${c.cardType} ${c.points}`).join(", ");

// `brief` is research_brief's answer with `household: true`. `goalCardTypes` limits the goal to the card types an owner's
// list names; the subject's other cards then join the family's. `followFamily` is false when the purpose keeps the case to
// its question.
export function caseBudget(brief, { goalCardTypes = [], followFamily = true } = {}) {
  const own = brief.gaps ?? [];
  const inGoal = (c) => goalCardTypes.length === 0 || goalCardTypes.includes(c.cardType);
  const goalCards = own.filter(inGoal).map(cardOf);
  const subject = { xref: brief.xref, name: brief.person?.name ?? brief.xref };

  const people = [];
  if (followFamily) {
    const rest = own.filter((c) => !inGoal(c)).map(cardOf);
    if (rest.length) people.push({ ...subject, relation: "subject, beyond the goal", cards: rest });
    for (const h of brief.household ?? []) {
      if (h.cards?.length) people.push({ xref: h.xref, name: h.name, relation: h.relation, cards: h.cards.map(cardOf) });
    }
  }
  const suppressed = [...(brief.suppressedCards ?? []), ...(brief.household ?? []).flatMap((h) => h.suppressedCards ?? [])]
    .map((c) => ({ xref: c.xref, name: c.name, cardType: c.cardType, reason: c.reason }));

  const goalPoints = sum(goalCards);
  const goalAsked = goalPoints * STEPS_PER_POINT;
  const goalSteps = goalCards.length ? Math.min(GOAL_MAX, Math.max(GOAL_MIN, goalAsked)) : 0;
  const familyPoints = people.reduce((total, p) => total + sum(p.cards), 0);
  const familyAsked = people.length * STEPS_PER_RELATIVE;
  const familySteps = Math.min(familyAsked, CASE_MAX - goalSteps);
  const totalSteps = goalSteps + familySteps;

  const arithmetic = [
    `goal: ${goalPoints} points × ${STEPS_PER_POINT} = ${goalAsked} steps, held to ${GOAL_MIN}–${GOAL_MAX}: ${goalSteps}`,
    followFamily
      ? `family: ${people.length} people with open cards × ${STEPS_PER_RELATIVE} = ${familyAsked} steps, held to the case's ${CASE_MAX} less the goal's ${goalSteps}: ${familySteps}`
      : "family: not followed, because the purpose keeps the case to its question",
    `case: ${goalSteps} + ${familySteps} = ${totalSteps} steps, and up to ${RECORDS_IN_HAND} more to read records already located`,
  ];

  const researcher = [
    `GOAL (${goalPoints} points): ${subject.name} (${subject.xref}): ${listed(goalCards)}.`,
    ...(people.length
      ? [`FAMILY (${familyPoints} points): capture each of these cards that a record you read answers, and search for them too.`,
        ...people.map((p) => `- ${p.relation}, ${p.name} (${p.xref}): ${listed(p.cards)}`)]
      : []),
    `BUDGET: ${totalSteps} steps for all these cards, and up to ${RECORDS_IN_HAND} more to read records already located. Spend them to capture as many points as possible: some cards are hard or cannot be answered, and the points are in the ones that can.`,
  ].join("\n");

  return {
    subject,
    goal: { cards: goalCards, points: goalPoints, steps: goalSteps },
    family: { people, points: familyPoints, steps: familySteps },
    suppressed,
    totalSteps,
    recordsInHand: RECORDS_IN_HAND,
    arithmetic,
    researcher,
  };
}

async function brief($, args) {
  const server = await $.mcp.connect("gedfire");
  if (!server.isConnected) throw new Error(`the gedfire server is not connected: ${server.message}`);
  const answer = await $.mcp.call(server.server, "research_brief", args);
  const text = answer.content.filter((block) => block.type === "text").map((block) => block.text).join("");
  if (answer.isError) throw new Error(`GedFire's research_brief failed: ${text.trim()}`);
  return answer.structuredContent ?? JSON.parse(text);
}

export async function caseBudgetTool($, { xref, studySurnames, scopeXrefs, belowQuay, goalCardTypes, followFamily }) {
  const args = { xref, household: true };
  if (studySurnames?.length) args.studySurnames = studySurnames;
  if (scopeXrefs?.length) args.scopeXrefs = scopeXrefs;
  if (belowQuay !== undefined) args.belowQuay = belowQuay;
  return JSON.stringify(caseBudget(await brief($, args), { goalCardTypes, followFamily }), null, 1);
}
