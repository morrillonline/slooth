# Descendants

A descendant study traces every descendant of one ancestor, or one couple, forward generation by generation. The goal is complete families: every child of each couple, then each child's spouses and children in turn. Find every child of a family before you move down to the next generation, because a missed child loses a whole branch. Descendants through daughters, who took other surnames, are as much in scope as those who kept the name.

## Settings

The settings are under `researchTargets` in `project.json`.

- `ancestor` and `spouse`: the person or couple the research starts from, as the owner states them. Treat the names and dates as the owner's statement, and grade them with the evidence-grading skill. Find every child of the ancestor before you research any grandchild. When `spouse` is given, research only the children of that couple. Record the ancestor's other marriages, but do not research their children. When `spouse` is `null`, research the children of every marriage.
- `generations`: how far forward to research. `1` means the children only, `2` adds the grandchildren, and so on. When it is `null`, there is no limit.
- `surnames`: when it is not empty, follow a line only through people born with one of these surnames or their other spellings. A daughter's spouse is in scope; the daughter's children are out of scope. When it is empty, follow every line.
- Records of living descendants are usually private. When the owner knows living family members, their knowledge is evidence: record it with the owner as the informant.

## Status: not supported yet

The pipeline cannot run this purpose yet, because GedFire selects targets only by surname.

1. Stop and tell the owner that the pipeline runs only a surname study today.
2. Offer `genealogy-casework` for one named descendant or question.
