// A subagent that searches for long hands its work to a fresh one. Every turn reads the whole context again, so a search
// session grows dearer with each step. A skill can tell a searcher to
// hand over; it cannot skip a refused call. This refuses a subagent's further search once it has taken
// MAX_STEPS steps, or once one of its turns reads MAX_CONTEXT tokens, and lets every other call run, so the searcher can
// still write its findings and report back.
//
// A step is one network round-trip, as the casework budget counts it: a page opened, a form sent with Return, a web fetch
// or search, or a shell command that fetches. A browser batch costs one step for each. Clicks, typing, waits and
// screenshots cost nothing. Past the limit, what is already open can still be read and a tab closed. The context is what the agent's
// last request to the model read: its input tokens, cache reads and cache writes.

// Capped to save tokens: every turn rereads the whole context.
export const MAX_STEPS = 35;
export const MAX_CONTEXT = 300000;

const SHELLS = new Set(["Bash", "PowerShell"]);
const FETCHES = /\b(curl|wget|Invoke-WebRequest|Invoke-RestMethod)\b|\bfetch\(/i;
// Browser actions that can change the page, and so load something new.
const POINTER = /click|^key$|^type$|drag/;
const RETURNS = /(^|[\s+])(Return|Enter)($|\s)/i;

// The actions of one browser call: each of a batch's, or the call itself.
function actionsOf(e) {
  if (!/browser/i.test(String(e.tool ?? ""))) return [];
  if (Array.isArray(e.actions)) return e.actions.map((a) => ({ name: String(a.name ?? ""), input: a.input ?? {} }));
  return [{ name: String(e.tool).split("__").pop(), input: e }];
}

const opensPage = ({ name, input }) => name === "navigate" || (name === "preview_start" && Boolean(input.url));
const sendsForm = ({ name, input }) => name === "computer" && input.action === "key" && RETURNS.test(String(input.text ?? ""));
const scripts = ({ name, input }) => name === "javascript_tool" && FETCHES.test(String(input.text ?? ""));
const changesPage = (a) => opensPage(a) || scripts(a) || a.name === "form_input" ||
  (a.name === "computer" && POINTER.test(String(a.input.action ?? "")));

const fetches = (e) => e.tool === "WebFetch" || e.tool === "WebSearch" || (SHELLS.has(e.tool) && FETCHES.test(String(e.command ?? "")));

// How many network round-trips a call costs.
export function stepsOf(e) {
  if (fetches(e)) return 1;
  return actionsOf(e).filter((a) => opensPage(a) || sendsForm(a) || scripts(a)).length;
}

// Whether a call could bring in something new, and so is refused past the limit.
export const searches = (e) => fetches(e) || actionsOf(e).some(changesPage);

export const contextOf = (usage) =>
  (usage?.input_tokens ?? 0) + (usage?.cache_read_input_tokens ?? 0) + (usage?.cache_creation_input_tokens ?? 0);

export function refusal(steps, context) {
  return `This session has made ${steps} searches and page loads and reads ${Math.round(context / 1000)}k tokens a turn, so each further ` +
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
    const cost = stepsOf(e);
    if (cost === 0 && !searches(e)) return next(e);
    const s = session(e.agentId);
    if (s.steps >= MAX_STEPS || s.context >= MAX_CONTEXT) return { deny: refusal(s.steps, s.context) };
    s.steps += cost;
    return next(e);
  }).catch(($, e, next) => next(e)); // An error here must never stop a call.

  on("turn.complete", { agentId: /./ }, async ($, e, next) => {
    sessions.delete(e.agentId);
    return next(e);
  });
};
