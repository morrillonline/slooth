// The budget of one case, computed from GedFire's research_brief by the rules of casework's budget.md, so that no agent
// sizes a case or drops its household by hand. It returns the goal's cards, the family's cards, the steps for each with
// the arithmetic, and the lines to give the first researcher unchanged. It reads the tree only through GedFire's server.

// The budget's numbers come from casework's budget.md. They are tuned to the agents of late 2026 and are not principles:
// revisit them, with budget.md, as agents improve.
export const STEPS_PER_POINT = 5;
export const CASE_MIN = 10;
export const CASE_MAX = 100;
export const PERSON_MIN = 2;
export const GOAL_SHARE_MIN = 1 / 3;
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
  const familyPoints = people.reduce((total, p) => total + sum(p.cards), 0);
  const allPoints = goalPoints + familyPoints;
  const pool = allPoints ? Math.min(CASE_MAX, Math.max(CASE_MIN, allPoints * STEPS_PER_POINT)) : 0;
  const share = (points, steps, of) => (points ? Math.max(PERSON_MIN, Math.round((steps * points) / of)) : 0);
  const floor = familyPoints ? Math.round(pool * GOAL_SHARE_MIN) : pool;
  const goalSteps = goalPoints ? Math.max(floor, share(goalPoints, pool, allPoints)) : 0;
  for (const p of people) p.steps = share(sum(p.cards), pool - goalSteps, familyPoints);
  const familySteps = people.reduce((total, p) => total + p.steps, 0);
  const totalSteps = goalSteps + familySteps;

  const arithmetic = [
    `case: ${allPoints} points × ${STEPS_PER_POINT} = ${allPoints * STEPS_PER_POINT} steps, held to ${CASE_MIN}–${CASE_MAX}: ${pool}, shared by points`,
    `goal: ${goalPoints} points: ${goalSteps} steps`,
    followFamily
      ? `family: ${familyPoints} points: ${familySteps} steps`
      : "family: not followed, because the purpose keeps the case to its question",
    `up to ${RECORDS_IN_HAND} more steps to read records already located`,
  ];

  const researcher = [
    `GOAL (${goalPoints} points, ${goalSteps} steps): ${subject.name} (${subject.xref}): ${listed(goalCards)}.`,
    ...(people.length
      ? [`FAMILY (${familyPoints} points, ${familySteps} steps): capture each of these cards that a record you read answers, and search for them too.`,
        ...people.map((p) => `- ${p.steps} steps: ${p.relation}, ${p.name} (${p.xref}): ${listed(p.cards)}`)]
      : []),
    `BUDGET: ${totalSteps} steps for every researcher together, and up to ${RECORDS_IN_HAND} more to read records already located. Each line's steps are that person's share: work the lines in order of points, never spend one person's share on another, never search a captured card, and move on when a share is spent.`,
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
