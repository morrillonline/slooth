// Slooth's mod: runs inside Claude Code, so users install no runtime for it (no Node). At the start, resume, clear and
// compaction of a session (not for subagents) it tells Claude whether the project is set up and what its research
// purpose is, writing nothing. It states, and enforces for the file tools, the one rule that binds every session:
// GedFire alone edits a GEDCOM file, and lets the plugin's GedFire server stand aside for a project that runs its own. It refuses a call to a record source until the agent has read that source's
// record-research reference. It hands a long search session to a fresh subagent (handoff.js), keeps an open case going until its question is answered or its budget is spent (keep-going.js), and keeps a copy of each page image a searcher reads (page-views.js). It shows a line above the prompt for each running subagent. It also serves the six tools the skills call: research_purpose, init_project, pedigree_chart, descendants_outline, case_budget and number_notes.

import { registerHandoff } from "./handoff.js";
import { registerKeepGoing } from "./keep-going.js";
import { registerPageViews } from "./page-views.js";
import { registerProgress } from "./progress.js";
import { registerReadFirst } from "./read-first.js";
import { initProject, projectListsGedfire, readPurpose } from "./project.js";
import { writePedigree } from "./pedigree.js";
import { writeDescendantsOutline } from "./descendants.js";
import { caseBudgetTool } from "./case-budget.js";
import { numberReportNotes } from "./notes.js";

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
  registerKeepGoing(on);
  registerPageViews(on);

  on("classic.SessionStart", async ($, e, next) => {
    const result = await next(e);
    return { ...result, additionalContext: [...(result.additionalContext ?? []), await sessionContext($), `Slooth: ${GEDCOM_RULE}`] };
  }).catch(($, e, next) => next(e)); // A failure here must never stop a session from starting.

  // Unlike the session-start context, this also reaches subagents.
  on("tool.call", { tool: ["Edit", "Write"] }, async ($, e, next) =>
    /\.ged$/i.test(e.file_path) ? { deny: GEDCOM_RULE } : next(e),
  ).catch(($, e, next) => (next.called ? next(e) : { deny: GEDCOM_RULE }));

  // GedFire's server makes the tree when it starts, so it needs no holding back, except in a project whose own .mcp.json
  // runs a gedfire server: two servers writing one tree would overwrite each other's changes.
  on("mcp.connect", async ($, e, next) => {
    if (!/^plugin:[^:]+:gedfire$/.test(String(e.server))) return next(e);
    if (!(await projectListsGedfire($, await $.session.root()))) return next(e);
    return { value: { isConnected: false, reason: "failed", message: "This project runs its own gedfire server, so Slooth's stands aside." } };
  }).catch(($, e, next) => next(e));

  on("session.start", async ($, e, next) => {
    await $.tool.register({
      name: "research_purpose",
      description: "Reads this Slooth project's project.json and returns its research purpose and the full path of the one purpose file to follow. Used by the slooth:research-purpose skill.",
      isReadOnly: true,
    });
    await $.tool.register({
      name: "init_project",
      description: "Merges a saved Slooth project's pending GEDCOM or GEDZIP import into its master tree, master.ged, through GedFire's server, once. GedFire makes the tree itself. Used by the slooth:setup skill after it writes project.json.",
    });
    await $.tool.register({
      name: "pedigree_chart",
      description: "Writes the pedigree chart of an ancestor study, read from the tree through GedFire, to research-reports/<folder>/pedigree.html, and returns its path. Used by the ancestors purpose of slooth:research-purpose at the end of each session.",
      isReadOnly: false,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["xref", "generations", "folder"],
        properties: {
          xref: { type: "string", description: "The starting person's xref, such as \"@I1@\"." },
          generations: { type: "integer", minimum: 1, maximum: 30, description: "How many generations of ancestors to draw." },
          folder: { type: "string", description: "The report folder's name under research-reports/, such as \"sarah-ashby-ancestors\"." },
        },
      },
    });
    await $.tool.register({
      name: "descendants_outline",
      description: "Numbers the descendants of a descendant study in the Register system, read from the tree through GedFire, and writes the numbered outline to research-reports/<folder>/register-outline.json. Returns its path. Used by the descendants purpose of slooth:research-purpose to choose the next family and to write the descendants report.",
      isReadOnly: false,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["xref", "generations", "folder"],
        properties: {
          xref: { type: "string", description: "The ancestor's xref, such as \"@I1@\"." },
          generations: { type: "integer", minimum: 1, maximum: 30, description: "How many generations of descendants to number." },
          surnames: { type: "array", items: { type: "string", minLength: 1 }, description: "The study's surnames and their spellings, when it follows only those lines; leave out to follow every line." },
          folder: { type: "string", description: "The report folder's name under research-reports/, such as \"ezra-holt-descendants\"." },
        },
      },
    });
    await $.tool.register({
      name: "case_budget",
      description: "Sizes one case from GedFire's research_brief by casework's budget rules: the goal's cards, the household's cards, the steps for each with the arithmetic, and the GOAL, FAMILY and BUDGET lines to give the first researcher unchanged. Used by the slooth:casework skill at intake.",
      isReadOnly: true,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["xref", "followFamily"],
        properties: {
          xref: { type: "string", description: "The case's subject, such as \"@I1@\"." },
          followFamily: { type: "boolean", description: "Whether the research purpose lets the case follow the family. False only for a purpose that keeps the case to its question." },
          goalCardTypes: { type: "array", items: { type: "string", minLength: 1 }, description: "The card types an owner's list names as the goal, such as [\"Biography\", \"Enrich person\"]; leave out to make every card of the subject the goal." },
          studySurnames: { type: "array", items: { type: "string", minLength: 1 }, description: "A surname study's surnames and their spellings." },
          scopeXrefs: { type: "array", items: { type: "string", minLength: 1 }, description: "The people another purpose names as its scope." },
          belowQuay: { type: "integer", minimum: 1, maximum: 3, description: "Pass only when the purpose file says to." },
        },
      },
    });
    await $.tool.register({
      name: "number_notes",
      description: "Numbers the notes of research-reports/<folder>/report.md in place: each [^key] in the text becomes <sup>n</sup> in the order of first use, and the \"[^key]: citation\" lines become a numbered list under ## Notes. Refuses a key with no note or a note given twice, or a record under Records found with no figure and no \"No figure:\" line, and drops a note never used. Used by the slooth:research-report skill when the report is finished.",
      isReadOnly: false,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["folder"],
        properties: {
          folder: { type: "string", description: "The report folder's name under research-reports/, such as \"ezra-holt-1748-1823-01\"." },
        },
      },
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

  on("tool.run", { tool: "mcp__slooth__pedigree_chart" }, async ($, e) => {
    try {
      return { result: await writePedigree($, e) };
    } catch (err) {
      return { deny: err.message };
    }
  });

  on("tool.run", { tool: "mcp__slooth__descendants_outline" }, async ($, e) => {
    try {
      return { result: await writeDescendantsOutline($, e) };
    } catch (err) {
      return { deny: err.message };
    }
  });

  on("tool.run", { tool: "mcp__slooth__case_budget" }, async ($, e) => {
    try {
      return { result: await caseBudgetTool($, e) };
    } catch (err) {
      return { deny: err.message };
    }
  });

  on("tool.run", { tool: "mcp__slooth__number_notes" }, async ($, e) => {
    try {
      return { result: await numberReportNotes($, e) };
    } catch (err) {
      return { deny: err.message };
    }
  });
};
