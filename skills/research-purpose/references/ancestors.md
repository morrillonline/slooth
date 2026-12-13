# My ancestors

An ancestor study traces one person's family back through all of their lines: two parents, four grandparents, eight great-grandparents, and so on. The goal is depth on every line. Prove each generation before you research the one above it, because a wrong parent puts every ancestor above that person in the wrong family. Siblings, cousins and other relatives are evidence, not targets: research them when their records name or identify an ancestor.

## Settings

The settings are under `researchTargets` in `project.json`.

- `startingPoint`: the starting person, and the parents and grandparents the owner knows. Each name and date is the owner's statement, and the statement is evidence: record it with the owner as the informant, and grade it with the evidence-grading skill. What the owner knows about themselves and the people they knew is firsthand information. What the owner was told about earlier generations is secondhand. Records of living people are usually private, so do not search for them. For a person who has died, look for records that support or test the statement. If a record conflicts with the statement, resolve the conflict by the rules of evidence and tell the owner.
- `generations`: how far back to research. `1` means the parents only, `2` adds the grandparents, and so on. When it is `null`, there is no limit.
- `surnames`: when it is not empty, follow a line only through people born with one of these surnames or their other spellings. A spouse born with another surname is in scope for their own facts, but that spouse's parents are out of scope. When it is empty, follow every line.

## Status: not supported yet

The pipeline cannot run this purpose yet, because GedFire selects targets only by surname.

1. Stop and tell the owner that the pipeline runs only a surname study today.
2. Offer `genealogy-casework` for one named ancestor or question.
