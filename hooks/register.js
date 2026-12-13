// Slooth's mod: runs inside Claude Code, so users install nothing (no Node). It has no Node APIs; files are reached
// through $. At the start, resume, clear and compaction of a session (not for subagents) it tells Claude whether the
// project is set up and what its research purpose is. It writes nothing.

// The purpose files of the research-purpose skill; its purpose.js holds the same table.
const PURPOSE_FILES = {
  ancestors: "ancestors.md",
  descendants: "descendants.md",
  surnameStudy: "surname-study.md",
  lineage: "lineage.md",
  question: "question.md",
};

async function sessionContext($) {
  const projectFile = `${await $.session.root()}/project.json`;
  if (!(await $.fs.exists(projectFile))) {
    return "Slooth: this project folder has no project.json, so it is not set up yet. Run the slooth:setup skill first, before other work.";
  }
  try {
    const project = JSON.parse((await $.fs.read(projectFile)).replace(/^﻿/, ""));
    const purpose = project?.researchTargets?.purpose;
    if (!Object.hasOwn(PURPOSE_FILES, purpose)) throw new Error(`researchTargets.purpose "${purpose}" is not a known purpose`);
    return `Slooth: this project's research purpose is "${purpose}". Before genealogy research, run the slooth:research-purpose skill, which reads ${PURPOSE_FILES[purpose]}.`;
  } catch (e) {
    return `Slooth: project.json cannot be used (${e.message}). Tell the user, and run the slooth:setup skill to correct it.`;
  }
}

export const register = (on) => {
  on("classic.SessionStart", async ($, e, next) => {
    const result = await next(e);
    return { ...result, additionalContext: [...(result.additionalContext ?? []), await sessionContext($)] };
  }).catch(($, e, next) => next(e)); // A failure here must never stop a session from starting.
};
