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
  2. The people that the last session's applies added to the tree, from the study summary's "Next" list: new bearers are the freshest leads.
  3. A person whose last research report names a record not yet searched in its recommendations, when that record is on a site the project lists as available.
  4. A new draw.
- Draw with GedFire's `select_targets`: `people: 7`, `surnames` and `studySurnames` both set to every surname and each of its spellings. Work the 7 people one after another, then draw again.
- Score a named person, or a person from "Next", with `select_targets` and `xrefs`, and the same `studySurnames`.
- Take the draw as given: re-ranking by hand makes points incomparable across sessions. A person GedFire draws again is a new case, which starts from everything the earlier cases found.
- Skip a person whose last case found nothing and left no record to search, unless a finding newer than that case names a new lead. Their findings folder and research report show it.
- A card is in scope when its person bore a study surname, or is the spouse of a bearer (for the spouse's own facts only). GedFire withholds every other card and lists it in `suppressedCards`: report those and do not work them.
- GedFire cannot yet limit a draw to `region`. Work the draw as given: the case limits its search to the region, and reports a person who lived outside it.

## The loop

1. Work the next case with `slooth:casework`, with the person's cards as its goal.
2. Apply the case's approved changesets before the next case begins, so each case starts from the tree the one before it left. The owner's request to run the study approves the save of each changeset an independent reviewer approved: do not stop to ask.
3. Add each person the apply created to the study summary's "Next" list.
4. Select the next case, until the session's budget is spent or the owner says to stop.

A new session starts from the tree, the findings and the study summary, so the work needs no other list.

## The study summary

Write it to `research-reports/<project>-surname-study/summary.md`, and update it at the end of each session. It is the record of the study's progress, for the owner and for whoever improves the method.

- A table with one row for each session: the date, the cases worked, and the points possible and earned for the goals' cards and for the families' cards, from the line that ends each case.
- Under the table, three to five sentences on the session: what it found, and why its points rose or fell against the sessions before it. Name the step that left points unearned before you blame the records.
- "Next": the people the session's applies added, with each one's xref, for the next session to work first.
- Under each session's sentences, a table of its cases in the order worked: the person, with birth and death years; the cards and their points, possible and earned; the outcome in a few words; and a link to the case's research report (`../<case folder>/report.md`).

## When the work is done

A surname study is never complete, because records go on giving up new bearers. Measure progress by the points earned in each session, and stop a session at its budget, not at a goal.
