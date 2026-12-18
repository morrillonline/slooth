# Scoring tables

Read this when you price a card by hand.

## Card types

| Card Type | Pursue when | Points |
| --- | --- | --- |
| New-Parent | The person has zero or one recorded parents. | 10 per parent found |
| New-Spouse | No recorded spouse family, and the person did not die under 17. | 5 per spouse, or full points for a proven negative |
| New-Child | The draw deals it for a spouse family with no children, where the husband bears a study surname. A child added to any family of the person pays, drawn or not. | 5 per child found |
| Enrich-Person | A birth, marriage or death date or place is not exact or has no source, or a name part is unknown. | 1 per date or place made exact, 1 per first source, plus the bonus once; 2 per found name part |
| Biography | A person in scope, even with existing notes. The draw deals it only to a man: in a random draw only beside another of his cards; always when he is named by xref. A woman's is claimed as extra credit and pays the same. | 3 plus the bonus, once per person per changeset |

- **Partial-name spouse:** a marriage record naming the spouse by one name part closes New-Spouse. The missing part is its own Enrich-Person +2.
- **Proven negative:** New-Spouse closes for full points only when a record made at or after the death states the person single or never married (a death record's marital status, "died unmarried") and the changeset writes it as the fact `NMR 0`. A census entry gives only that year's status, and a failed search is not a negative.

## The Enrich-Person card

One card per person lists every birth, death and marriage that lacks an exact date, an exact place or a source (a marriage appears on one spouse's card only). Gap name: `enrich-fact`.

```
base      = 1 per missing date + 1 per missing place + 1 per missing first source, over every listed fact
card      = base + difficulty bonus (once)
collected = 1 per listed gap that the changeset closes, + the bonus (once)
```

- A date closes its gap when it becomes exact or an honest range, and a place when it becomes exact. A fact with nothing recorded counts 3.
- Partial credit pays. A value that is still inexact, a restated value, a residence, a burial that does not stand for the death, the marriage of a family the changeset creates and a note pay nothing toward Enrich-Person. A cited residence, a cited burial of that kind and a cited biography note are Biography credit. Nothing written pays nothing, bonus included.
- `validate_changeset` prices it: pass `{xref, class: "enrich-person", gap: "enrich-fact", points: 1, bonus: <score − nominalPoints>}` in `cards` and read `pointsPreview.closed[]`.

## The Biography card

One repeatable card per person for new cited biography: military service, occupation, education, migration, community life, property, probate. The draw deals it only to a man: in a random draw it is offered only beside another of his cards, and a man named by xref always gets it. A woman's Biography card is never drawn: claim it as extra credit, priced the same way, and it pays the same. No gap name.

```
card      = 3 + difficulty bonus      (3, 8, 13 or 18)
collected = card, once per person per changeset, when the changeset adds a cited fact beyond birth, death and marriage, or a cited note, with information his record does not already hold
```

- A fact pays when it cites a source and, after the changeset, holds a value, date, place, detail (a type, an age) or cited source and page that no fact of its kind on that record held before. It can be an occupation, census entry, residence, immigration, education or other event or attribute of his, or a divorce, engagement or other fact of a family he is a partner in.
- A note pays for new information whether its citation is new or one his notes already carry: a second note from the same record pays again when it records something not captured before. A new citation that strengthens an existing note without new text also pays. The note is a plain person-level note with source citations.
- Pays nothing: an uncited fact; a name, a sex, a birth, a death or a marriage, which are not biography; a burial that closes the death gap (paid as the death); a change to only the quotation, QUAY or commentary of a citation; a deletion alone; a note that restates information his notes already hold, in any wording (the reviewer denies it as a duplicate); an identical replay; a note without `purpose: "biography"`.
- Several qualifying facts and notes for one person still pay once; a later changeset with more new information pays again. Fact cards pay alongside it.
- Capture opportunistically from records already open; charge fresh searches to the family's allowance.
- In a finding, write the fact in `draft.facts` with its grade, and give the note `"purpose": "biography"` with its `cites`; `draft_changeset` carries both to their ops. `select_targets` (a draw of `people`, or `xrefs`) and `research_brief` list the card with its `score` after the man's other cards. `validate_changeset` prices it: pass `{xref, class: "biography", points: <score>}` in `cards` and read `pointsPreview.closed[]`.

## Difficulty

`rawDifficulty = era + region + anchor`

| era of the core event | weight |
| --- | --- |
| 1900 or later | 0 |
| 1800–1899 | 1 |
| 1700–1799 | 2 |
| before 1700 | 3 |

| region of the core event | weight |
| --- | --- |
| US state or Canadian province | 0 |
| England, Wales, Scotland, Ireland | 1 |
| other Europe | 2 |
| anywhere else, unparseable, or none | 3 |

| anchor (New-Parent, New-Spouse, New-Child only) | weight |
| --- | --- |
| the subject's birth date or place is inexact or missing | +1 |
| both exact | 0 |

| rawDifficulty | band | bonus |
| --- | --- | --- |
| 0 | Common | +0 |
| 1–2 | Uncommon | +5 |
| 3–4 | Rare | +10 |
| 5–7 | Legendary | +15 |

- The core event: ancestry — birth; descendancy — marriage, else birth; enrichment and biography — the person's birth (else the first dated fact), and the birth place for region.
- The anchor subject is the existing person with the gap, never the person being sought.

Example: a cited birth with no place (1), a cited death with an inexact date and no place (2), a cited marriage with no date (1) → base 4, Uncommon +5 → `Uncommon Enrich-Person +9`. Writing the exact death date and place and the exact marriage date collects 3 + 5 = 8.

## Error corrections

A correction is its own claim, using the four gap types. The wrong value must have been on the tree.

| Correction | Card | Points |
| --- | --- | --- |
| a birth, marriage or death date or place corrected | Enrich-Person | 1 per date, 1 per place |
| the first source on a birth, marriage, death or burial | Enrich-Person | 1 per fact (`citation-birth`, …) |
| a source that raises a birth, marriage, death or burial's best QUAY, such as a record on a fact cited only to the owner's statement | Enrich-Person | 1 per fact, each time the best QUAY rises |
| a child moved to a different parent | New-Parent | 10 per parent |
| a spouse link moved to the right person | New-Spouse | 5 |
| sex corrected | Enrich-Person | 1 |
| a wrong name part corrected (not a spelling variant) | Enrich-Person | 2 per part |
| a duplicate merged | Enrich-Person | 5 |

- Add the difficulty bonus; for a moved child the subject is the child.
- A first source pays on top of any improvement to that fact, and so does a source that raises its best QUAY. A second source that does not raise the best QUAY, a corrected citation or a regrade of a citation already held pays nothing. A removal alone pays nothing.
- For a moved child or spouse, use `mint: false` with the moved person and the new family in `linkedXrefs`. The changeset must state the before-value.

## Interest tiebreaker

Only to choose which of two opportunistic finds to pursue first: +10 for the study's root ancestor or spouse, +5 for a founding-line person. It never changes a card's name or points and never re-ranks a draw.

## Examples

- New-Spouse card; the census shows the spouse and four children → close it, plus four separate New-Child cards.
- `Unknown /Unknown/`; a probate names "Nancy" → one Enrich-Person +2; the surname stays open at +2.
- A record fetched to exclude a same-name runner-up closes gaps on the runner-up → each is its own card.
- A pension file opened for a death date also names the person's regiment and service years → the death is Enrich-Person; a cited note on the service is `Uncommon Biography +8` for a person born 1840s in Maine. A second note in the same changeset citing the same pension file adds nothing.
- A census entry opened for a man's birth year also gives his trade → the cited occupation is his Biography card, with no note written.
