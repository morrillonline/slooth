// A case goes on until its question is answered or its budget is spent. A model will still stop after a finding to ask
// whether to go on, whatever its skill says; this keeps it going. While a case is open (a finding or a dead end was written
// in this session, and its research report was not), the first stop of a turn is sent back with that reminder. A second
// stop in the same turn ends it, because the agent may be waiting on the owner: for a sign-in, the save or a decision.
// A stop while an agent is still at work is let through, because the session can only wait for it.

import { isSearch } from "./handoff.js";

// A GedFire tool, from the plugin's own server or a project's.
const GEDFIRE_TOOL = /^mcp__(plugin_slooth_)?gedfire__/;
const REPORT = /research-reports[\\/][^\\/]+[\\/]report\.md$/i;

const wroteFinding = (e) => GEDFIRE_TOOL.test(String(e.tool)) && /__validate_finding$/.test(String(e.tool)) && e.write !== undefined;

export function reminder(searches) {
  return `Slooth: this case is still open, after ${searches} ${searches === 1 ? "search" : "searches"} in this session. ` +
    "Do not stop to ask the owner whether to continue: keep researching until the question is answered with proof, every " +
    "planned record is searched, or the case's budget is spent. If you are waiting on the owner, for a sign-in, the approval " +
    "to save or a decision only the owner can make, say so in one line and end the turn.";
}

const AT_WORK = new Set(["pending", "running", "waiting"]);

// The open case of this session. A reload forgets it, and the next finding opens it again.
const state = { open: false, searches: 0 };

export const registerKeepGoing = (on) => {
  on("tool.call", { tool: /__validate_finding$|^Write$|browser|^WebFetch$|^WebSearch$|^Bash$|^PowerShell$/i }, async ($, e, next) => {
    const result = await next(e);
    if (result.deny || result.isError) return result;
    if (isSearch(e)) state.searches += 1;
    if (wroteFinding(e)) state.open = true;
    if (e.tool === "Write" && REPORT.test(String(e.file_path ?? ""))) Object.assign(state, { open: false, searches: 0 });
    return result;
  }).catch(($, e, next) => next(e)); // Counting must never stop a call.

  on("classic.Stop", async ($, e, next) => {
    const result = await next(e);
    if (!state.open || e.stop_hook_active) return result;
    if ((await $.agent.list()).some((a) => AT_WORK.has(a.status))) return result;
    return { ...result, block: reminder(state.searches) };
  }).catch(($, e, next) => next(e)); // A failure here must never keep a session from stopping.
};
