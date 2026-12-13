---
name: scoring
description: Score the point value of a genealogy research gap (a missing parent, spouse, child, or an inexact date/place) or of cited biographical detail, and name it in a fixed card format. Use this while working a genealogy research target to decide whether a nearby, opportunistically-noticed gap (an extra spouse, child, or precise fact spotted in the same record) or a biographical detail in an opened record is worth pursuing now versus deferring, or to compare the relative value of candidate targets. Deliberately duplicates GedFire's own card-scoring model in a lightweight, self-contained, no-tooling form for this in-the-moment judgment call — not a replacement for GedFire's `select-targets` draw.
---

# Genealogy Scoring

Apply the rules of professional genealogy, no more and no less: the rules of evidence in Elizabeth Shown Mills's books, and Register style with the _Chicago Manual of Style_ for prose, family documentation and citations.

A card is one gap in the tree (a missing parent, spouse or child, an inexact date or place, or an unknown name part) or a man's biography. Closing it collects its points. Name a card the moment you notice it: `{Difficulty} {Type} +{Points}`, e.g. `Rare New-Child +15` or `Uncommon Biography +8`. GedFire scores drawn cards; this skill is the same math for finds you notice mid-search.

The point tables, difficulty bands, error corrections and examples are in [references/scoring-tables.md](references/scoring-tables.md). Read it when you price a card.

## The five card types

Use only these; record the specific fact beside the card, never in its type.

- **New-Parent** — 10 per parent.
- **New-Spouse** — 5, or full points when a record states the person never married.
- **New-Child** — 5 per child; each child is a card of its own.
- **Enrich-Person** — one card per person: 1 per date or place made exact and 1 per first source on their birth, death and marriages, plus 2 per found name part.
- **Biography** — 3 per man per changeset, for new cited biography: a fact beyond birth, death and marriage (an occupation, a residence, an immigration) or a note about his life. Offered beside another of his cards in a random draw, and always to a man named by xref; repeatable.

Each adds a difficulty bonus (+0, +5, +10, +15) from the era, the region and, for New-* cards, how exactly the subject's birth is known.

## What counts as a gap

- **Exact date:** day, month and year with no qualifier. A dual year (`2 FEB 1681/82`) is exact.
- **Honest range:** a `BET … AND …` range of 12 months or less, cited at QUAY 2 or better, is not a gap. It is the honest answer when no record gives the day.
- **Exact place:** town plus state (outside the US, the first jurisdiction below the country).
- **A burial counts as a death:** an exact burial closes the death gap. Record it as a burial.
- **Unknown name:** a placeholder (`Unknown`, blank), not a nickname, initial or unproven maiden name. Work it through the person's family, never by searching the placeholder.

## What pays

- A date or place pays when it closes its gap: the value becomes exact, or the date becomes an honest range. A value that is better but still inexact, a less specific one or a respelling pays nothing.
- Correcting a wrong value on the tree pays, using the four gap types.
- The first source on an uncited birth, marriage, death or burial pays 1.
- Biography pays for a cited fact beyond birth, death and marriage that adds a value, date, place or source the record did not hold, and for a cited note with information none of the person's notes holds; a restated fact or note pays nothing.
- A find beside your target is always its own card; it never changes the original card.
- Collect every supported card, higher value first.

## Conditions

- No points for a person outside the study's scope.
- No points for a claim the evidence does not support.
