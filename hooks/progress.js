// A line above the prompt for each running subagent: its task, how long it has run, what it last did and how long ago.
// A research subagent can be out for 20 minutes and more while the conversation says nothing, and the line shows it is
// working. It is drawn from the calls the subagent makes, so it costs no tokens.

const TICK_MS = 5000;
const ENDED = new Set(["completed", "failed", "killed"]);
const FINDING_WRITER = /\bwrite-finding\.js\b/;
// A GedFire tool, from the plugin's own server or a project's.
const GEDFIRE_TOOL = /^mcp__(plugin_slooth_)?gedfire__/;
// A finding written through GedFire (validate_finding with write), or by a project's own script.
const wroteFinding = (e) => (GEDFIRE_TOOL.test(e.tool) && /__validate_finding$/.test(e.tool) && e.write !== undefined) || FINDING_WRITER.test(e.command ?? "");
const ACTION_CHARS = 60;

const clip = (text) => (text.length > ACTION_CHARS ? `${text.slice(0, ACTION_CHARS - 1)}…` : text);

const host = (url) => {
  const match = /^(?:[a-z]+:\/\/)?(?:www\.)?([^/?#]+)/i.exec(url ?? "");
  return match ? match[1] : "a page";
};

// What a tool call is doing, in words for the person watching.
function describeCall(e) {
  const tool = String(e.tool);
  if (tool === "Bash" || tool === "PowerShell") return e.description || "running a command";
  if (tool === "WebSearch") return "searching the web";
  if (tool === "WebFetch") return `reading ${host(e.url)}`;
  if (tool === "Read" || tool === "Grep" || tool === "Glob") return "reading files";
  if (tool === "Write" || tool === "Edit") return "writing a file";
  if (GEDFIRE_TOOL.test(tool)) return "checking the family tree";
  const opened = tool.endsWith("__navigate") ? e.url : e.actions?.find?.((a) => a.name === "navigate")?.input?.url;
  if (opened) return `opening ${host(opened)}`;
  if (/browser|chrome/i.test(tool)) return "reading a web page";
  return "working";
}

const duration = (ms) => {
  const seconds = Math.max(0, Math.floor(ms / 1000));
  return seconds < 60 ? `${seconds}s` : `${Math.floor(seconds / 60)}m`;
};

function line(agent, now) {
  const parts = [agent.task, duration(now - agent.startedAt)];
  if (agent.findings) parts.push(`${agent.findings} ${agent.findings === 1 ? "finding" : "findings"}`);
  if (agent.action) parts.push(`${agent.action} (${duration(now - agent.actedAt)} ago)`);
  return parts.join(" · ");
}

// Kept here rather than in $.state: a reload only loses the lines, and each agent's next call brings its own back.
const running = new Map();
let now = 0;
let ticker = null;

const redraw = ($) => $.ui.invalidate("ui.render");

// Time passes with no event, so the lines are redrawn on a timer while an agent runs. An agent that ended without a
// turn of its own to say so is dropped here.
async function tick($) {
  now = await $.clock.now();
  const listed = new Map((await $.agent.list()).map((a) => [a.id, a.status]));
  for (const id of running.keys()) {
    if (ENDED.has(listed.get(id))) running.delete(id);
  }
  if (!running.size) {
    ticker?.cancel();
    ticker = null;
  }
  redraw($);
}

async function track($, id, task) {
  now = await $.clock.now();
  running.set(id, { task, startedAt: now, actedAt: now, action: "", findings: 0 });
  ticker ??= $.clock.every(TICK_MS, () => tick($));
  redraw($);
}

export const registerProgress = (on) => {
  on("agent.spawn", async ($, e, next) => {
    const result = await next(e);
    if (result.agentId) await track($, result.agentId, e.description || e.subagentType);
    return result;
  }).catch(($, e, next) => next(e)); // Progress must never stop an agent.

  on("tool.call", async ($, e, next) => {
    const id = e.agentId;
    if (!id) return next(e);
    // An agent that was already out when the mod loaded is picked up at its next call.
    if (!running.has(id)) {
      const listed = (await $.agent.list()).find((a) => a.id === id);
      if (listed) await track($, id, listed.description || listed.type);
    }
    const agent = running.get(id);
    if (!agent) return next(e);
    agent.action = clip(describeCall(e));
    agent.actedAt = now = await $.clock.now();
    redraw($);
    const result = await next(e);
    if (!result.deny && !result.isError && wroteFinding(e)) {
      agent.findings += 1;
      redraw($);
    }
    return result;
  }).catch(($, e, next) => next(e));

  on("turn.complete", async ($, e, next) => {
    if (e.agentId && running.delete(e.agentId)) redraw($);
    return next(e);
  });

  on("ui.render", { component: "AbovePrompt" }, async ($, e, next) => {
    if (e.props.hasSurvey || !running.size) return next(e);
    const { Box, Text } = $.ui.resolve(e);
    return h(Box, { flexDirection: "column" },
      ...[...running.values()].map((agent) => h(Text, { dimColor: true, wrap: "truncate" }, line(agent, now))));
  });
};
