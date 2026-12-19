# Descendants

A descendant study traces every descendant of one ancestor, or one couple, forward generation by generation. The goal is complete families: every child of each couple, then each child's spouses and children in turn. Find every child of a family before you move down to the next generation, because a missed child loses a whole branch. Descendants through daughters, who took other surnames, are as much in scope as those who kept the name.

## Settings

The settings are under `researchTargets` in `project.json`.

- `ancestor` and `spouse`: the person or couple the research starts from, as the owner states them. Treat the names and dates as the owner's statement, and grade them with the evidence-grading skill. Find every child of the ancestor before you research any grandchild. When `spouse` is given, research only the children of that couple. Record the ancestor's other marriages, but do not research their children. When `spouse` is `null`, research the children of every marriage.
- `generations`: how far forward to research. `1` means the children only, `2` adds the grandchildren, and so on. When it is `null`, there is no limit.
- `surnames`: when it is not empty, follow a line only through people born with one of these surnames or their other spellings. A daughter's spouse is in scope; the daughter's children are out of scope. When it is empty, follow every line.
- Records of living descendants are usually private. When the owner knows living family members, their knowledge is evidence: record it with the owner as the informant.

## Selecting targets

- Pick the target people yourself, then pass them to GedFire, which makes each person's cards. Take GedFire's cards and points as given.
- Find the `ancestor` and `spouse` in the tree. A person who is not in the tree yet is the first target: add them from the owner's statement, cited as the owner's statement.
- Work one generation at a time. The targets are the people of the earliest generation whose family is not complete: a person who lived to adulthood and whose marriages and children are not yet searched.
- Pick the next generation only when every family of the generation before it is complete or has no avenue left.
- Never pick a person beyond `generations`, or a person `surnames` leaves out (a daughter's spouse is in scope; her children are not).
- The scope is the `ancestor` and `spouse`, the descendants that `research_brief` lists for the ancestor with `generations` `{ "direction": "descendants", "count": <generations, or 30 when it is null>, "surnames": <surnames, when not empty> }`, and their spouses.
- A family is complete when GedFire deals it no New child card within the scope, or when no avenue is left.

## The standard

- Research each parent-child link broadly enough to prove it: the family, the associates and the namesakes of the place, and every jurisdiction and source that could confirm or challenge it (BCG rubric KD1).
- Present the result in a descending format the field accepts, the Register or the NGSQ system, with each couple placed in their time and place (Standards 72–73).

## Status: not supported yet

This purpose's loop is not built yet.

1. Stop and tell the owner that this kind of research is not ready yet.
2. Offer `slooth:casework` for one named descendant or question.
