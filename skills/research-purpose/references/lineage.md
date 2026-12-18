# Lineage proof

A lineage proof documents one line of descent, from a living applicant back to one ancestor, to the standard a lineage society will accept. The goal is proof, not discovery. Each link, that this person was the child of that one, must rest on records that state or clearly imply it, with the birth, marriage and death of each person in the line. Only the people in the line are targets; their spouses and children are in scope as evidence. Report a link that is probable but not proved as a gap. Never record it as a conclusion.

## Settings

The settings are under `researchTargets` in `project.json`.

- `applicant`: the living person who applies to the society. The applicant's statements about themselves and their parents are firsthand evidence. A society also asks for the applicant's own vital records, which are private and only the applicant can supply: ask the owner for them, and cite each one as the owner provides it.
- `line`: every person between the applicant and the ancestor, as the owner states them, from the applicant's parent up. Verify it one link at a time, in order. Each name is the owner's statement, and the statement is evidence: grade it, then find the records that support or test each link. Never search for a different line. When a link cannot be proved, or the records contradict it, report the gap or the conflict to the owner; do not look for another parent.
- `ancestor`: the ancestor the society requires. The proof is done when a documented link reaches this person. Prove who the ancestor was, as the society defines that ancestor: name, dates, places and, where the society requires it, the service or event that qualifies them.
- `society`: the lineage society the proof is for. Its standard of proof decides what the application needs (see "Society standards").

## Selecting targets

- Pick the target people yourself, then pass them to GedFire, which makes each person's cards. Take GedFire's cards and points as given.
- Find each person of the line in the tree. A person who is not in the tree yet is the first target: add them from the owner's statement, cited as the owner's statement.
- The targets are the links of `line`, in order from the applicant: each target is the child of a link not yet proved. A pack holds the next links in order.
- Research the spouses and children of the people on the line as evidence for the line. Their records create points of correspondence (shared names, places, dates and associates) that tell a person of the line apart from others of the same name. Pick no other person.
- The scope is the applicant, each person of `line`, the `ancestor`, and their spouses and children. Ask GedFire for the line's cards with `belowQuay: 3`, so that each birth, marriage and death of the line whose best citation is below QUAY 3 is a card (see "Society standards").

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

## Status: not supported yet

This purpose's loop is not built yet.

1. Stop and tell the owner that this kind of research is not ready yet.
2. Offer `slooth:casework` for one generation of the line at a time.
