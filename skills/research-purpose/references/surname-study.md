# Surname study

A surname study collects every person who bore the surnames, related to each other or not, and sorts them into their families. The goal is breadth: a full roll of the name's bearers, each one told apart from the others of the same name by dates, places and family. A bearer with no known link to anyone else in the tree is still a full member of the study. The hardest and most valuable work is to tell apart people of the same name and join each one to the right family.

## Settings

The settings are under `researchTargets` in `project.json`.

- `surnames`: the names studied. Each one has its other spellings. Treat a person recorded under an other spelling as a candidate bearer of that surname, and prove the identity to the same standard as any match. Never treat an other spelling as a new surname.
- `region`: where the study looks for bearers. Research only bearers who lived in the region. Trace a bearer who moved into the region back to their place of origin, but do not research the relatives who stayed behind. When `region` is `null`, research bearers anywhere.

## Who is in scope

- Research a person who bore one of the surnames in full: parents, spouses, children, vital facts and biography.
- Research the spouse of a bearer only for the spouse's own facts: birth, marriage, death, and the names of the spouse's parents as text. Do not add the spouse's parents or ancestry to the tree.
- Give little value to the children of a woman who bore the surname, and to the parents and children of a spouse. The tree keeps them; the research does not chase them. A man's children bear his surname and are in scope.
- Leave out every other surname, a famous connection too.

## What to search for

- Search for a target person, never the surname alone. A bare surname search returns too much noise to use.
- Count the burials of the surnames: compare each burial index for the surnames with the tree, one region at a time, and make a target of each burial the tree does not hold.

## Selecting targets

Each case is one person and the household around them, with every card GedFire deals them (`slooth:casework`).

- Take the cases of a session in this order, and stop at the session's budget:
  1. People the owner names for the session, or in `sourceNotes`. When the owner names a list instead (a file of people in order), take its next people whose last column is empty, and write the session's date in that column for each person worked.
     - Make the card types the list names each person's goal: pass them to `case_budget` as `goalCardTypes`.
     - Keep the household's cards in the case. A record that answers the goal often opens points for the family.
  2. The people that the last session added to the tree, as its session summary names them: new bearers are the freshest leads.
  3. A person whose last research report names a record not yet searched in its recommendations, when that record is on a site the project lists as available.
  4. A new draw.
- Draw with GedFire's `select_targets`: `people: 7`, `surnames` and `studySurnames` both set to every surname and each of its spellings. Work the 7 people one after another, then draw again.
- Score a named person, or a person the last session added, with `select_targets` and `xrefs`, and the same `studySurnames`.
- Take the draw as given: re-ranking by hand makes points incomparable across sessions. A person GedFire draws again is a new case, which starts from everything the earlier cases found.
- Skip a person whose last case found nothing and left no record to search, unless a finding newer than that case names a new lead. Their findings folder and research report show it.
- A card is in scope when its person bore a study surname, or is the spouse of a bearer (for the spouse's own facts only). GedFire withholds every other card and lists it in `suppressedCards`: report those and do not work them.
- GedFire cannot yet limit a draw to `region`. Work the draw as given: the case limits its search to the region, and reports a person who lived outside it.

## The loop

1. Work the next case with `slooth:casework`, with the person's cards as its goal.
2. Apply the case's approved changesets before the next case begins, so each case starts from the tree the one before it left. The owner's request to run the study approves the save of each changeset an independent reviewer approved: do not stop to ask.
3. Note each person the apply created, for the session summary.
4. Select the next case, until the session's budget is spent or the owner says to stop.

A new session starts from the tree, the findings and the last session summary, so the work needs no other list.

## The session summary

Write each session's summary (`slooth:research-purpose`, "The session summary") to `research-reports/<project>-surname-study/`.
Describe its Project Progress as "How to Describe Session Progress" says.

## When the work is done

A surname study is never complete, because records go on giving up new bearers. Stop a session at its budget, not at a goal.

## How to Describe Session Progress

- Give the total number of individuals and the total number of families in the family file, from GedFire's `get_document_stats` at the end of the session.
- Give the number of individuals and the number of families that changed during the session.
- Count each person and family once, whether the session changed or added them, from the "stamped CHAN" lines in the logs of the changesets that the session applied.
