# My ancestors

An ancestor study traces one person's family back through all of their lines: two parents, four grandparents, eight great-grandparents, and so on. The goal is depth on every line. Prove each generation before you research the one above it, because a wrong parent puts every ancestor above that person in the wrong family. Siblings, cousins and other relatives are evidence, not targets: research them when their records name or identify an ancestor.

## Settings

The settings are under `researchTargets` in `project.json`.

- `startingPoint`: the starting person, and the parents and grandparents the owner knows. Each name and date is the owner's statement, and the statement is evidence: record it with the owner as the informant, and grade it with the evidence-grading skill. What the owner knows about themselves and the people they knew is firsthand information. What the owner was told about earlier generations is secondhand. Records of living people are usually private, so do not search for them. For a person who has died, look for records that support or test the statement. If a record conflicts with the statement, resolve the conflict by the rules of evidence and tell the owner.
- `generations`: how far back to research. `1` means the parents only, `2` adds the grandparents, and so on. When it is `null`, there is no limit.
- `surnames`: when it is not empty, follow a line only through people born with one of these surnames or their other spellings. A spouse born with another surname is in scope for their own facts, but that spouse's parents are out of scope. When it is empty, follow every line.

## Selecting targets

- Pick the target people yourself, then pass them to GedFire, which makes each person's cards. Take GedFire's cards and points as given.
- Find each person of `startingPoint` in the tree. A person who is not in the tree yet is the first target: add them from the owner's statement, cited as the owner's statement.
- Walk each line up from the starting person. On each line, the target is the earliest person whose parents are missing from the tree or rest only on the owner's statement. Pick the nearest generation first, across all lines, so the tree grows evenly.
- Then pick the ancestors already in the tree who still have open cards (a missing date, place or spouse), nearest generation first.
- Never pick a person beyond `generations`, or above a spouse whose surname `surnames` leaves out.
- The scope is the starting person, the ancestors that `research_brief` lists for that person with `generations` `{ "direction": "ancestors", "count": <generations, or 30 when it is null>, "surnames": <surnames, when not empty> }`, and their spouses.

## Status: not supported yet

This purpose's loop is not built yet.

1. Stop and tell the owner that this kind of research is not ready yet.
2. Offer `slooth:casework` for one named ancestor or question.
