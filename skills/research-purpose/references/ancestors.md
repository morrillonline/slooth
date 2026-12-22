# My ancestors

An ancestor study traces one person's family back through all of their lines: two parents, four grandparents, eight great-grandparents, and so on. The goal is depth on every line.
Prove each parent link before you research the parents above it on that line. A wrong parent puts every ancestor above that person in the wrong family. Siblings, cousins and other relatives are evidence, not targets: research them when their records name or identify an ancestor.

## Settings

The settings are under `researchTargets` in `project.json`.

- `startingPoint`: the starting person, and the parents and grandparents the owner knows. Each name and date is the owner's statement, and the statement is evidence: record it with the owner as the informant, and grade it with the evidence-grading skill. What the owner knows about themselves and the people they knew is firsthand information. What the owner was told about earlier generations is secondhand. Records of living people are usually private, so do not search for them. For a person who has died, look for records that support or test the statement. If a record conflicts with the statement, resolve the conflict by the rules of evidence and tell the owner.
- `generations`: how far back to research. `1` means the parents only, `2` adds the grandparents, and so on. When it is `null`, there is no limit.
- `surnames`: when it is not empty, follow a line only through people born with one of these surnames or their other spellings. A spouse born with another surname is in scope for their own facts, but that spouse's parents are out of scope. When it is empty, follow every line.

## Intake

- Tell the owner the starting person and the parents and grandparents that the owner knows. Give each one's dates and places as the owner states them.
- Find each of them in the tree with `find_person`. Add each person that the tree does not hold, cited as the owner's statement, by a changeset that casework drafts and the reviewer approves.
- Ask the owner, in one message, for the private records of the living and the recent generations: birth, marriage and death certificates the family holds.

## Selecting targets

- Pick the target people yourself, then pass them to GedFire, which makes each person's cards. Take GedFire's cards and points as given.
- The scope is the starting person, the ancestors that `research_brief` lists for that person with `generations` `{ "direction": "ancestors", "count": <generations, or 30 when it is null>, "surnames": <surnames, when not empty> }`, and their spouses. Do not pass `belowQuay`.
- The frontier is the people of the scope whose parents are missing from the tree: GedFire's New parent cards. Parents that a reviewed changeset adds are proved by that review, and join the frontier then.
- Never wait for the rest of the generation: the rule to prove each parent link first holds on each line, not across a generation.
- Take the targets from the frontier nearest generation first, so the tree grows evenly, and by GedFire's points within a generation. Then take the open cards (a missing date, place or source) of the ancestors already proved, nearest generation first.
- The number of ancestors doubles with each generation, so never select a whole generation. Ask GedFire for the cards of the nearest open generation, at most 500 people at a time. Take only the cases that the session's budget allows.
- Never pick a person beyond `generations`, or above a spouse whose surname `surnames` leaves out.
- Skip a person of the frontier whose parents were searched with no avenue left, as the person's findings record, unless a finding newer than that search gives a new lead. Name the person in the summary's frontier with the records searched.

## The loop

Each case is one couple of the frontier: their parents, or the open cards of one family.

1. Work the next case with `slooth:casework`.
2. Apply the case's approved changesets when the owner says to save. The parents it proves join the frontier.
3. Select again from the tree, and work the next case, until the session's budget is spent.

A new session starts from the tree and the findings, so the work needs no list of its own.

## Done

- The study is done when every line has reached `generations`, or has no avenue left. With no limit, it is never done: each session ends at its budget.
- At the end of each session, write the casework research report for each case. Then write the ancestor summary ("The ancestor summary").
- Then draw the pedigree chart: call `mcp__slooth__pedigree_chart` with the starting person's xref, `generations` (30 when it is null) and the summary's folder name. Open the file that it returns in Claude's browser.
- End with the session summary (`slooth:research-purpose`, "The session summary") in the same folder, with its Project Progress ("How to Describe Session Progress").

## The ancestor summary

Write it to `research-reports/<starting person>-ancestors/summary.md`, and update it each session.

- Number the generations from the starting person, generation 1, and list each ancestor of each generation by line: name, birth and death with dates and places, and the spouse.
- For each parent link, name the record that proves it and its QUAY, or say that it rests on the owner's statement.
- List the frontier at the end: each person whose parents are not yet found, with the next record to search.

## How to Describe Session Progress

- Give the number of ancestors in the family file, and the number possible within `generations` when it is set.
- Give the number of parent links proved this session, and the number of lines that have no avenue left.
- Give the number of individuals and the number of families that changed during the session.
- Count each person and family once, whether the session changed or added them, from the "stamped CHAN" lines in the logs of the changesets that the session applied.
