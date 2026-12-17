// Slooth's mod: runs inside Claude Code, so users install no runtime for it (no Node). At the start, resume, clear and
// compaction of a session (not for subagents) it tells Claude whether the project is set up and what its research
// purpose is, writing nothing. It states, and enforces for the file tools, the one rule that binds every session:
// GedFire alone edits a GEDCOM file, and serves GedFire on the project's tree once it exists. It refuses a call to a record source until the agent has read that source's
// record-research reference. It hands a long search session to a fresh subagent (handoff.js), and keeps a copy of each page image a searcher reads (page-views.js). It shows a line above the prompt for each running subagent. It also serves the two tools the skills call: research_purpose and init_project.

import { registerHandoff } from "./handoff.js";
import { registerPageViews } from "./page-views.js";
import { registerProgress } from "./progress.js";
import { registerReadFirst } from "./read-first.js";
import { initProject, projectListsGedfire, readPurpose } from "./project.js";

const GEDCOM_RULE = "Never edit a GEDCOM file by hand, with a file tool or a script; make every edit through the GedFire MCP tools, because they check a change before they write it.";

async function sessionContext($) {
  try {
    const { purpose, fileName } = await readPurpose($);
    return `Slooth: this project's research purpose is "${purpose}". Run the slooth:research-purpose skill, which reads ${fileName}, before you answer the first message, even a greeting.`;
  } catch (e) {
    if (e.code === "NO_PROJECT") {
      return "Slooth: this project folder has no project.json, so it is not set up yet. Run the slooth:setup skill first, before other work.";
    }
    return `Slooth: project.json cannot be used (${e.message}). Tell the user, and run the slooth:setup skill to correct it.`;
  }
}

export const register = (on) => {
  registerProgress(on);
  registerReadFirst(on);
  registerHandoff(on);
  registerPageViews(on);

  on("classic.SessionStart", async ($, e, next) => {
    const result = await next(e);
    return { ...result, additionalContext: [...(result.additionalContext ?? []), await sessionContext($), `Slooth: ${GEDCOM_RULE}`] };
  }).catch(($, e, next) => next(e)); // A failure here must never stop a session from starting.

  // Unlike the session-start context, this also reaches subagents.
  on("tool.call", { tool: ["Edit", "Write"] }, async ($, e, next) =>
    /\.ged$/i.test(e.file_path) ? { deny: GEDCOM_RULE } : next(e),
  ).catch(($, e, next) => (next.called ? next(e) : { deny: GEDCOM_RULE }));

  // The plugin's gedfire server needs the project's tree: hold it back at session start until the tree exists, and in a
  // project whose own .mcp.json runs a gedfire server. init_project connects it once it has made the tree.
  on("mcp.connect", async ($, e, next) => {
    if (!/^plugin:[^:]+:gedfire$/.test(String(e.server))) return next(e);
    const root = await $.session.root();
    if ((await $.fs.exists(`${root}/master.ged`)) && !(await projectListsGedfire($, root))) return next(e);
    return { value: { isConnected: false, reason: "failed", message: "Slooth holds its gedfire server until this project has a tree, or because the project runs its own." } };
  }).catch(($, e, next) => next(e));

  on("session.start", async ($, e, next) => {
    await $.tool.register({
      name: "research_purpose",
      description: "Reads this Slooth project's project.json and returns its research purpose and the full path of the one purpose file to follow. Used by the slooth:research-purpose skill.",
      isReadOnly: true,
    });
    await $.tool.register({
      name: "init_project",
      description: "Creates the master tree master.ged for a saved Slooth project, without ever overwriting it, merges a pending GEDCOM or GEDZIP import into it, and registers the GedFire MCP server for it in .mcp.json. Used by the slooth:setup skill after it writes project.json.",
    });
    return next(e);
  });

  on("tool.run", { tool: "mcp__slooth__research_purpose" }, async ($) => {
    try {
      const { purpose, fileName } = await readPurpose($);
      return { result: `${purpose} ${$.plugin.root}/skills/research-purpose/references/${fileName}` };
    } catch (e) {
      return { deny: e.message };
    }
  });

  on("tool.run", { tool: "mcp__slooth__init_project" }, async ($) => {
    try {
      return { result: (await initProject($)).join("\n") };
    } catch (e) {
      return { deny: e.message };
    }
  });
};
