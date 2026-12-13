# Lineage proof

A lineage proof documents one line of descent, from a living applicant back to one ancestor, to the standard a lineage society will accept. The goal is proof, not discovery. Each link, that this person was the child of that one, must rest on records that state or clearly imply it, with the birth, marriage and death of each person in the line. Only the people in the line and their spouses are in scope. Report a link that is probable but not proved as a gap. Never record it as a conclusion.

## Settings

The settings are under `researchTargets` in `project.json`.

- `applicant`: the living person who applies to the society. The applicant's statements about themselves and their parents are firsthand evidence. A society also asks for the applicant's own vital records, which are private and only the applicant can supply: ask the owner for them, and cite each one as the owner provides it.
- `line`: every person between the applicant and the ancestor, as the owner states them, from the applicant's parent up. Verify it one link at a time, in order. Each name is the owner's statement, and the statement is evidence: grade it, then find the records that support or test each link. Never search for a different line. When a link cannot be proved, or the records contradict it, report the gap or the conflict to the owner; do not look for another parent.
- `ancestor`: the ancestor the society requires. The proof is done when a documented link reaches this person. Prove who the ancestor was, as the society defines that ancestor: name, dates, places and, where the society requires it, the service or event that qualifies them.

## Status: not supported yet

The pipeline cannot run this purpose yet, because GedFire selects targets only by surname.

1. Stop and tell the owner that the pipeline runs only a surname study today.
2. Offer `genealogy-casework` for one generation of the line at a time.
