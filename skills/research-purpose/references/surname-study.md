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

- Draw new targets with GedFire's `select_targets`. It scores every gap of the bearers of the study's surnames and draws the people whose gaps are worth the most points. Take the draw as given, because re-ranking by hand makes points incomparable across waves.
- The points carry the priorities of a surname study: a missing parent, spouse or child of a bearer is worth more than a missing date or place, and a date or place is worth more than a detail.
- A card is in scope when its person bore a study surname, or is the spouse of a bearer (for the spouse's own facts only). GedFire withholds every other card. Report the withheld cards and do not queue them.
- GedFire cannot yet limit a draw to `region`. Queue the draw as given. The research packet limits the search to the region, and the researcher reports a person who lived outside it.

## When the work is done

A surname study is never complete, because records go on giving up new bearers. Measure progress by the cards closed in each wave, and stop a session at its budget, not at a goal.
