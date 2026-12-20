// A subagent that searches for long hands its work to a fresh one. Every turn reads the whole context again, so a search
// session grows dearer with each step: one researcher that ran to 294k tokens cost a third of a session. A skill can tell a
// searcher to hand over; it cannot skip a refused call. This refuses a subagent's further search once it has taken
// MAX_STEPS searches, or once one of its turns reads MAX_CONTEXT tokens, and lets every other call run, so the searcher can
// still write its findings and report back.
//
// A search is a browser call, a web fetch or search, or a shell command that fetches. The context is what the agent's
// last request to the model read: its input tokens, cache reads and cache writes.

// These limits are tuned to the agents of late 2026 and are not principles: revisit them as agents improve. MAX_CONTEXT was
// 150k until a researcher began at about 75k before its first search and handed over after a few turns of page images,
// losing what it had learned; 300k is about where the longest sessions peaked before any limit.
export const MAX_STEPS = 35;
export const MAX_CONTEXT = 300000;

const SHELLS = new Set(["Bash", "PowerShell"]);
const FETCHES = /\b(curl|wget|Invoke-WebRequest|Invoke-RestMethod)\b|\bfetch\(/i;

export function isSearch(e) {
  const tool = String(e.tool ?? "");
  if (/browser/i.test(tool) || tool === "WebFetch" || tool === "WebSearch") return true;
  return SHELLS.has(tool) && FETCHES.test(String(e.command ?? ""));
}

export const contextOf = (usage) =>
  (usage?.input_tokens ?? 0) + (usage?.cache_read_input_tokens ?? 0) + (usage?.cache_creation_input_tokens ?? 0);

export function refusal(steps, context) {
  return `This session has made ${steps} searches and reads ${Math.round(context / 1000)}k tokens a turn, so each further ` +
    "search costs more than a fresh searcher's. Hand over now: write each finding you hold, and each search that found " +
    "nothing as a dead end, then report back what the records showed and the first avenue the next searcher should take.";
}

// Each subagent's searches and context. A reload only starts the count again.
const sessions = new Map();
const session = (id) => {
  if (!sessions.has(id)) sessions.set(id, { steps: 0, context: 0 });
  return sessions.get(id);
};

export const registerHandoff = (on) => {
  on("turn.step", async function* ($, e, next) {
    const result = yield* next(e);
    if (e.agentId && result?.usage) session(e.agentId).context = contextOf(result.usage);
    return result;
  });

  // Only the tools that can search, and only a subagent's calls.
  on("tool.call", { tool: /browser|^WebFetch$|^WebSearch$|^Bash$|^PowerShell$/i, agentId: /./ }, async ($, e, next) => {
    if (!isSearch(e)) return next(e);
    const s = session(e.agentId);
    if (s.steps >= MAX_STEPS || s.context >= MAX_CONTEXT) return { deny: refusal(s.steps, s.context) };
    s.steps += 1;
    return next(e);
  }).catch(($, e, next) => next(e)); // An error here must never stop a call.

  on("turn.complete", { agentId: /./ }, async ($, e, next) => {
    sessions.delete(e.agentId);
    return next(e);
  });
};
