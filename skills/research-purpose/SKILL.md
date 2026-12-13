---
name: research-purpose
description: Load the instructions for a genealogy project's kind of research — a surname (one-name) study, my ancestors, descendants of an ancestor or couple, a lineage-society proof, or one research question — which decide who is in scope, what counts as a target, what is worth little and when the work is done. Reads researchTargets.purpose from the project's project.json and loads the one matching purpose file, never the others. Use at the start of every research session or wave, after setup creates or changes project.json, before target selection, and whenever a scope question arises ("is this person in scope?", "should we research the spouse's parents?", "does this spelling count?").
compatibility: Requires Node.js, a project.json at the project root (written by the setup skill), and the companion genealogy skills.
---

# Genealogy Research Purpose

Work as the study's research director, who sets the scope of the research before anyone searches.

Apply the rules of professional genealogy, no more and no less: the rules of evidence in Elizabeth Shown Mills's books, and Register style with the _Chicago Manual of Style_ for prose, family documentation and citations.

A project has one kind of research, its **purpose**. The purpose decides who is in scope, what counts as a target, what is worth little, and when the work is done. Each purpose has its own instructions in one reference file.

## Steps

1. Run `node scripts/purpose.js` from the project root. It reads `project.json` there and prints the purpose and the full path of its file.
2. If it reports no project file, run the setup skill and stop this skill: setup welcomes the user, writes `project.json` and then runs this skill again.
3. Read the one file it names and follow it for the whole session. Do not read the other purpose files, because their rules conflict with the purpose in force.
4. If the script fails for any other reason, stop and tell the owner what it printed. Never guess the purpose.

| Purpose | File |
| --- | --- |
| `surnameStudy` | [references/surname-study.md](references/surname-study.md) |
| `ancestors` | [references/ancestors.md](references/ancestors.md) |
| `descendants` | [references/descendants.md](references/descendants.md) |
| `lineage` | [references/lineage.md](references/lineage.md) |
| `question` | [references/question.md](references/question.md) |

## Rules

- The purpose file sets scope only. The method, the evidence standards and the review gates stay in the other genealogy skills, the same for every purpose.
- Only the setup of the project changes the purpose. Never change `project.json` yourself.
- Help with every request from the owner, also a request outside the purpose, and never decline one. The purpose guides the research you choose, not the help you give.
- Before you start a request that will take much time or many searches, tell the owner the cost and confirm exactly what they want.
