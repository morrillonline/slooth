# The case folder

Read this when you open a case for the owner. A task from a research pipeline names its own files instead.

## Where the files go

| What | Where |
| --- | --- |
| The plan, the agents' tasks and the log | `cases/<case>/` |
| Findings and dead ends | `findings/<XREF>-<name>/`, by `slooth:record-research`; every case shares them |
| Page images that a searcher reads | `page-views/`; Slooth saves them |
| Correlation drafts | `cases/<case>/correlation/` |
| The proposal and its changesets | `cases/<case>/proposal/`; a fix pass in `cases/<case>/proposal-fix-<N>/` |
| Apply reports | `cases/<case>/applied/` |
| The research report | `research-reports/<case>/`, by `slooth:research-report` |

- Name the case at intake as `slooth:research-report` names a report folder, `<name>-<birth>-<death>-<NN>`, and never rename it. Name the report folder when you write the report, as that skill says, and record its path in the plan.
- Give a subject who is not in the tree the target `@NewI_<given>_<surname>@` in each finding, and file those findings in `findings/NewI_<given>_<surname>/`. A changeset that adds the person mints the tree xref.
- Never put a finding, a changeset or a page image in the plan: name it by its id or its path.

## The plan

Write `cases/<case>/plan.md` at intake, and keep it current: a later session or agent reads it to learn where the case stands.

```markdown
# <Subject's name> (<birth>–<death>): <the goal in one sentence>

## Goal

<The question as the owner wrote it, then in precise words: a name, a date range and a place.>

## Cards

| Card | Person | Points | Steps | Status |
| --- | --- | --- | --- | --- |
| <card name> | <name> | <points> | <used>/<allowed> | <open, or the status below> |

## Budget

<N> steps: <the cards' steps and the family's steps, and how each was set>. Family steps used: <n>.

## Plan

<For each card, the records that it calls for, why each should exist, and the order in which to search them.>

## Open work

- <F-… or a person>: work: <the record that would settle it, and why>.

## Log

- <date>: <what was done, by you or an agent>; <steps used>; <outcome>.
```

- Give each card one status when its work ends: `answered: F-…`, `searched, nothing found: F-…` with its dead ends, `no avenue left: <why>`, or `out of steps at <used>/<budget>`.
- Put in the open work each `work:` note that you or a review add after a finding is written, because GedFire does not change a finding's notes.
- Record in the log each dispatch and its return, each hand-over with its note, each tool or source that failed and what you did instead, and each denial and how you resolved it.
- Add a card that the records open to the table when you begin to work it, with its price.
