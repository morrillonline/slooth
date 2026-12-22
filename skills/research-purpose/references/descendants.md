# Descendants

A descendant study traces every descendant of one ancestor, or one couple, forward generation by generation. The goal is complete families: every child of each couple, then each child's spouses and children in turn. Find every child of a family before you move down to the next generation, because a missed child loses a whole branch. Descendants through daughters, who took other surnames, are as much in scope as those who kept the name.

## Settings

The settings are under `researchTargets` in `project.json`.

- `ancestor` and `spouse`: the person or couple the research starts from, as the owner states them. Treat the names and dates as the owner's statement, and grade them with the evidence-grading skill. Find every child of the ancestor before you research any grandchild. When `spouse` is given, research only the children of that couple. Record the ancestor's other marriages, but do not research their children. When `spouse` is `null`, research the children of every marriage.
- `generations`: how far forward to research. `1` means the children only, `2` adds the grandchildren, and so on. When it is `null`, there is no limit.
- `surnames`: when it is not empty, follow a line only through people born with one of these surnames or their other spellings. A daughter's spouse is in scope; the daughter's children are out of scope. When it is empty, follow every line.
- Records of living descendants are usually private. When the owner knows living family members, their knowledge is evidence: record it with the owner as the informant.

## Intake

- Tell the owner the ancestor, and the spouse when given, with the dates and places the owner states, and the generations and surnames that limit the study.
- Find each of them in the tree with `find_person`. Add a person that the tree does not hold, cited as the owner's statement, by a changeset that casework drafts and the reviewer approves.
- Ask the owner, in one message, what the owner knows of the living and the recent generations: names, and the private records the family holds.

## Selecting targets

- Pick the target families yourself, then pass their people to GedFire, which makes each person's cards. Take GedFire's cards and points as given.
- The scope is the `ancestor` and `spouse`, the descendants that `research_brief` lists for the ancestor with `generations` `{ "direction": "descendants", "count": <generations, or 30 when it is null>, "surnames": <surnames, when not empty> }`, and their spouses.
- Pass `surnames` to GedFire as strings: each surname and each of its spellings.
- At the start of each session, and after each case is applied, call `mcp__slooth__descendants_outline` with the ancestor's xref, `generations` (30 when it is null), the same surnames, and the report folder's name.
- Its `register-outline.json` lists each numbered person, in Register order, with each family and every child.
- A case is one family of the outline: one couple and their children. A person of the study who lived to adulthood and has no recorded marriage is a case too: GedFire deals that person a New spouse card.
- Take the nearest generation first, and within it the cases with the most points. Research a child's own family only after the family the child was born into is complete or has no avenue left: a missed child loses a whole branch.
- Never pick a person beyond `generations`, or a child of a person `surnames` leaves out (a daughter's spouse is in scope; her children are not).
- Skip a family whose search is already recorded (see "When a family is complete"), unless a finding newer than that search names a new child of the family.

## When a family is complete

- Never judge a family complete because GedFire deals it no New child card: GedFire deals that card only to a family with no children.
- Prove completeness from a record that gives the number of children. The best are the 1900 and 1910 US censuses, which asked each wife and widow how many children she had borne and how many were living.
- Other records of the number: a will or estate divided among all the children, a family Bible, or an obituary that gives the number of children.
- Record the number on the family as fact NCHI, with its citations, in the case's changeset: `draft_changeset` writes NCHI on a family. NCHI 0 is a couple proved to have no children.
- The family is complete when the children in the tree reach its NCHI. When they fall short, the difference is the number of children still to find: name it in the report.
- With no record of the number, prove completeness by a reasonably exhaustive search of the records that list children, for the family's time and place.
- These records are every census household of the couple through the wife's 45th year, the parents' probate and heirs, the births and baptisms of the town and church, and the parents' obituaries.
- Record NCHI from such a search only when the reviewer approves its proof argument. Otherwise the family has no avenue left: say so in its case report, with the searches made.
- GedFire's family record does not show NCHI yet. To find a family's NCHI or recorded search, Grep the findings of the husband and the wife for the family's xref.

## The loop

Each case is one family: its children, and the open cards of the couple and the children.

1. Work the next case with `slooth:casework`. Its goal is every child of the couple, and the record of their number that proves the family complete.
2. Apply the case's approved changesets when the owner says to save. Then call `mcp__slooth__descendants_outline` again: the children added join the outline.
3. Select again from the outline, and work the next case, until the session's budget is spent.

A new session starts from the tree and the findings, so the work needs no list of its own.

## Done

- The study is done when every family within `generations` is complete or has no avenue left. With no limit, it is never done: each session ends at its budget.
- At the end of each session, write the casework research report for each case. Then call `mcp__slooth__descendants_outline`, and write the descendants report from it.
- End with the session summary (`slooth:research-purpose`, "The session summary") in the outline's folder, with its Project Progress ("How to Describe Session Progress").

## The descendants report

Write it to `research-reports/<ancestor>-descendants/descendants.md`, in the outline's folder, and update it each session. Use the Register system, the descending format of the *New England Historical and Genealogical Register* (Standard 72).

- Open with a short introduction: the ancestor, the generations and the lines researched, and how each family's completeness was judged.
- Give each numbered person an entry, in number order, under a heading for each generation.
- Open each entry with the person's number and name, the given name followed by the generation number as a superscript: `2. Asa² Holt (Ezra¹)`. The parentheses hold the given names of the ancestors in the outline's `line`, nearest first.
- Then give the birth, the death and the burial, and each marriage with the spouse's birth, death and parents. Write the couple's life, in its time and place, by `slooth:family-history-writing` (Standard 73).
- Then list the children of each marriage, with the outline's roman numeral, in birth order: name, birth, and death or marriage in a few words. A child with a number has an entry of his or her own, and the number stands before the roman numeral.
- End each family with its completeness: the number of children and the record that gives it, the search that stands in for it, or the number still to find.
- Cite every fact in a footnote, from the tree's citations, in *Evidence Explained* form ([citations.md](../../research-report/references/citations.md)).
- Give no date or place for a living person: write "living".
- Never put an xref, a finding id, a card or a point in the report, and never a search that found nothing: the casework reports hold the searches.

## The standard

- Research each parent-child link broadly enough to prove it: the family, the associates and the namesakes of the place, and every jurisdiction and source that could confirm or challenge it (BCG rubric KD1).
- Present the result in a descending format the field accepts, the Register or the NGSQ system, with each couple placed in their time and place (Standards 72–73).

## How to Describe Session Progress

- Give the total number of descendants and the total number of their families, from the outline.
- Give the number of families that are complete, and the number of children still to find.
- Give the number of individuals and the number of families that changed during the session.
- Count each person and family once, whether the session changed or added them, from the "stamped CHAN" lines in the logs of the changesets that the session applied.
