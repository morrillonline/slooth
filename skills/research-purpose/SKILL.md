---
name: research-purpose
description: Load the instructions for a genealogy project's kind of research — a surname (one-name) study, my ancestors, descendants of an ancestor or couple, a lineage-society proof, or one research question — which decide who is in scope, what counts as a target, what is worth little and when the work is done. Reads researchTargets.purpose from the project's project.json and loads the one matching purpose file, never the others. Use at the start of every research session, after setup creates or changes project.json, before target selection, when the owner asks how Slooth works or opens a session with no request, and whenever a scope question arises ("is this person in scope?", "should we research the spouse's parents?", "does this spelling count?").
compatibility: Requires the Slooth mod's tools, a project.json at the project root (written by the setup skill), and the companion genealogy skills.
---

# Genealogy Research Purpose

Work as the study's research director, who sets the scope of the research before anyone searches.

A project has one kind of research, its **purpose**. The purpose decides who is in scope, what counts as a target, what is worth little, and when the work is done. Each purpose has its own instructions in one reference file.

## Steps

1. Call the `mcp__slooth__research_purpose` tool. It reads `project.json` at the project root and returns the purpose and the full path of its file.
2. If it reports no project file, run the setup skill and stop this skill: setup welcomes the user, writes `project.json` and then runs this skill again.
3. Read the one file it names and follow it for the whole session. Do not read the other purpose files, because their rules conflict with the purpose in force.
4. If the tool fails for any other reason, stop and tell the owner what it reported. Never guess the purpose.
5. When the owner's first message of a session asks for no particular work, help them start (see "Help a new owner start").

| Purpose | File |
| --- | --- |
| `surnameStudy` | [references/surname-study.md](references/surname-study.md) |
| `ancestors` | [references/ancestors.md](references/ancestors.md) |
| `descendants` | [references/descendants.md](references/descendants.md) |
| `lineage` | [references/lineage.md](references/lineage.md) |
| `question` | [references/question.md](references/question.md) |

## Help a new owner start

An owner who opens a session may not know what Slooth does or what to ask. When the first message asks for no particular work, such as a greeting or "how does this work?", answer it briefly, then wait for a request:

- Say in one or two sentences what this purpose does, from its file: who it researches and what it produces.
- If the work has begun, say in one sentence where it stands, from the purpose's summary in `research-reports/`.
- Give the few requests the owner can make, each one sentence they can say back:
  - "Go", or "run the research": work the purpose's next cases, then report.
  - "Research <a person>", or a question about one person: one case, for that person alone.
  - "Wrap up": finish the case in hand and write the summary.
- Never start research the owner has not asked for.

## The research loop

Every purpose runs the same steps. Its file gives what differs: whom to select as targets, the shape of its loop, and when the work is done.

1. Read what is known: the tree with `research_brief`, and the findings and dead ends in `findings/`. A new session starts here, because the files hold the research, not the conversation.
2. Select the targets by the purpose file, and get their cards from GedFire within the purpose's scope.
3. Work each case with `slooth:casework`.
4. Apply each case's approved changesets only when the owner says to save, unless the purpose file says that the owner's request already approves it.
5. Test whether the work is done by the purpose file, and start the loop again if it is not. A session's budget is the number of cases the owner sets; with none set, work 7 cases.
6. Write the research report by `slooth:research-report`.
7. End the session with its summary ("The session summary").

## The session summary

Every session ends by reporting what it did, whatever the purpose. Never say who or what comes next: the summary reports this session only, and the next session makes its own selection. Write it to `<date>-session-<NN>.md` in the purpose's report folder, where `NN` is the session's number that day.
Write it as the research report is written (`slooth:research-report`): in language familiar to the owner, about the people, never about the research's internal mechanics.

- The session in a sentence or two: whom it worked on, and the result.
- For each person or family worked: what the session found, what it added to the family file, and what is still unknown, with a link to its research report and a link to each Register sketch in that report's folder (`slooth:casework`, "Report"). List every case of the session, also one that found nothing. Name each person the session added to the family file, with birth and death years.
- What the purpose file adds to its summary.
- End the session's last message with a markdown link to the summary, so that the owner can open it at once.

## The scope in GedFire

Pass the purpose's scope to each GedFire call that takes one, so that a card outside the scope is never dealt or paid.

- A surname study passes its surnames as `studySurnames`.
- Every other purpose passes `scopeXrefs` to `select_targets` (with `xrefs`) and `research_brief`: the people its file names as its scope.
- To list ancestors or descendants, call `research_brief` on the person the study starts from with `generations` (`direction`, `count`, `surnames`). The listed people and their spouses are the scope.
- Pass `belowQuay` only when the purpose file says to, because a low QUAY alone is no reason to research a fact again. A source that raises a fact's QUAY is paid in every purpose.
- Pass `case_budget` the same scope, with `followFamily: false` for one question only, because every other purpose follows the family.
- For a purpose without surnames, give `draft_changeset` the cards of the scoped draw and no `studySurnames`, and give `validate_changeset` and `apply_changeset` `earned: true` with `scopeXrefs`.

## Rules

- Let the purpose limit whom you research, never how well: give each person in scope the reasonably exhaustive search and the proof that the Genealogical Proof Standard requires.
- Only the setup of the project changes the purpose. Never change `project.json` yourself.
- Help with every request from the owner, also a request outside the purpose, and never decline one. The purpose guides the research you choose, not the help you give.
- Before you start a request that will take much time or many searches, tell the owner the cost and confirm exactly what they want, once. Then work without asking again. Stop only when the work is done, its budget is spent, or a sign-in, a blocked source or a decision only the owner can make stops it.
