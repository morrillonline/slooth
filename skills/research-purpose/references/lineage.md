# Lineage proof

A lineage proof documents one line of descent, from a living applicant back to one ancestor, to the standard a lineage society will accept. The goal is proof, not discovery. Each link, that this person was the child of that one, must rest on records that state or clearly imply it, with the birth, marriage and death of each person in the line. Only the people in the line are targets; their spouses and children are in scope as evidence. Report a link that is probable but not proved as a gap. Never record it as a conclusion.

## Settings

The settings are under `researchTargets` in `project.json`.

- `applicant`: the living person who applies to the society. The applicant's statements about themselves and their parents are firsthand evidence. A society also asks for the applicant's own vital records, which are private and only the applicant can supply: ask the owner for them, and cite each one as the owner provides it.
- `line`: every person between the applicant and the ancestor, as the owner states them, from the applicant's parent up. Verify it one link at a time, in order. Each name is the owner's statement, and the statement is evidence: grade it, then find the records that support or test each link. Never search for a different line. When a link cannot be proved, or the records contradict it, report the gap or the conflict to the owner; do not look for another parent.
- `ancestor`: the ancestor the society requires. The proof is done when a documented link reaches this person. Prove who the ancestor was, as the society defines that ancestor: name, dates, places and, where the society requires it, the service or event that qualifies them.
- `society`: the lineage society the proof is for. Its standard of proof decides what the application needs (see "Society standards").

## Intake

- Tell the owner the line, one generation to a line, from the applicant up to the ancestor. Give each person's dates and places as the owner states them.
- Find each person of the line in the tree with `find_person`. Add each person that the tree does not hold, cited as the owner's statement, by a changeset that casework drafts and the reviewer approves.
- Ask the owner whether a society has already approved part of the line, and look for one yourself (see "Society standards"). Prove only the links below it, and cite the approval for the rest.
- Ask the owner, in one message, for the applicant's own vital records and for the private civil records of recent generations. Cite each one as the owner gives it.

## Selecting targets

- Pick the target people yourself, then pass them to GedFire, which makes each person's cards. Take GedFire's cards and points as given.
- The targets are the links of `line`, in order from the applicant. A link is a child of the line and the child's parents.
- Research the spouses and children of the people on the line as evidence for the line. Their records create points of correspondence (shared names, places, dates and associates) that tell a person of the line apart from others of the same name. Pick no other person.
- The scope is the applicant, each person of `line`, the `ancestor`, and their spouses and children. Ask GedFire for the line's cards with `belowQuay: 3`. Then each birth, marriage and death of the line whose best citation is below QUAY 3 is a card (see "Society standards").

## The loop

Each link is one case, worked in order from the applicant.

1. Work the next link not yet proved with `slooth:casework`. Its goal is records that state or clearly imply that the child was the child of these parents. The goal also includes the birth, marriage and death of each of them, with dates and places.
2. Apply the case's approved changesets when the owner says to save, then take the next link.
3. When a link cannot be proved, or the records contradict it, stop the line there: report the gap or the conflict, and never search for another parent.

## Done

- The proof is done when every link from the applicant to the `ancestor` rests on a citation at QUAY 3 that states or clearly implies it. Each person on the line must also have a documented birth, marriage and death, and the society's own requirements must be met.
- The proof stops early when a link has no avenue left. Report it with each search that found nothing and the records that could still prove it.
- In both cases, write the lineage report ("The lineage report"). It is the product of the proof. The research report that casework writes for each link stays with the case, as the record of how the link was researched.
- End each session with the session summary (`slooth:research-purpose`, "The session summary") in `research-reports/<applicant>-lineage/`, with its Project Progress ("How to Describe Session Progress").

## The lineage report

Write it in a form that the major societies accept: DAR, NSSAR and the General Society of Mayflower Descendants share it. Meet each rule of `society` that differs. Write it to `research-reports/<applicant>-lineage/lineage.md`.

- Number the generations from the applicant, generation 1, up to the `ancestor`. Write nothing above the ancestor.
- Give each generation the person's full name; the date and place of birth, marriage and death; and the spouse's full name with the dates and places of the spouse's birth and death. Write dates as `12 Oct 1788` and places from town to state or country, without abbreviations.
- Give full dates and places for generations 1 to 3. From generation 4 up, give at least a date and place of birth or of death for each person.
- Under each generation, list its documents. For each document, give the full citation and its QUAY. Name the facts that it proves: birth, marriage, death, or the link to the child in the generation below.
- Prove the child through whom descent is claimed in every generation. When a link rests on indirect evidence, give the proof argument after its documents.
- For a generation that a society has already approved, cite the approved application or published genealogy, by its national number where it has one. Also cite the record that connects it to the generation below.
- Name each red flag and explain it in a note: a birth before the parents' marriage, or an age that does not fit, such as a father who died before the child's birth.
- List each gap at the end: the generation, the fact or link not proved, and the record that could prove it. Name the records only the owner can supply, such as the applicant's birth certificate with the parents' names.
- Keep a copy of each record in `research-reports/<applicant>-lineage/documents/`, from the page images the research saved in `page-views/`: one full-page image for each, without marks, with a file name that starts with its generation number.

## Society standards

Each lineage society publishes its own standard of proof, and the application must meet it. `society` names the society the proof is for. Read that society's current standard, for example the NSSAR *Genealogy Committee Policies* (sar.org) or the application rules of the General Society of Mayflower Descendants (themayflowersociety.org and its state societies). Where the society's standard and these instructions differ, the society's standard decides what the application needs.

The societies share these provisions. Meet them even before you read the standard:

- Prove every parent-child link of the line, and the birth, marriage and death of each person on it, with dates and places.
- Give each parent-child relationship of the line an elevated QUAY: at least one citation at QUAY 3, a record with primary information that states or clearly implies the link. A link whose best citation is lower, such as the owner's statement alone, is a gap in the application.
- Other kinds of research do not track this directly: they cite the best source they know of.
- Prove each fact with a record that traces back to a person who knew of the event, or to an institution that kept records at the time (a government, a church, a court, a funeral home). A family tree, a GEDCOM file or an index entry without its record is not proof.
- For the recent generations, from about 1900, the societies ask for civil certificates of birth, marriage and death. These records are private: ask the owner for them.
- Document the spouse of each person on the line, not only the person.
- A generation the society has already approved (in an earlier member's application, or in a society's published genealogy such as the Mayflower *Silver Books*) may not need proof again. Check for one first, and prove only the links below it.
- DNA can support one link at most. It never replaces the records for the line.

## How to Describe Session Progress

- Give the number of links of the line that are proved, out of the total number of links.
- Give the number of links proved this session, and name each link that remains unproved.
- Give the number of individuals and the number of families that changed during the session.
- Count each person and family once, whether the session changed or added them, from the "stamped CHAN" lines in the logs of the changesets that the session applied.
