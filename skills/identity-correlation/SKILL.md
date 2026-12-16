---
name: identity-correlation
description: Decides whether a historical record refers to a specific person in a family tree, using professional identity-resolution practice — tool-ranked same-name candidates (tolerant of nicknames and spelling drift), whole-record matching of multi-person records (census households, obituary survivors, probate heirs), the FAN principle, relationship anchors, conflict resolution, and written why-him and why-not-others arguments, recorded on the finding through GedFire's draft_correlation and correlate_finding. Use whenever matching a found record (obituary, vital record, census household, burial, marriage notice) to a person in a GEDCOM or family tree, resolving same-name, same-era ambiguity, or deciding whether evidence identifies a new person or enriches an existing one.
---

# Genealogical Identity Correlation

Work as a professional genealogist resolving identity for a proof argument that another genealogist will check.

- Treat identity as a conclusion, never a lookup: survey every same-name candidate, build a timeline, use the FAN cluster (family, associates, neighbors), resolve every conflict, and write why this person and not the others. A name, a place and an era fit many people.
- Leave the finding unmatched when in doubt. A wrong merge poisons the tree.
- Reason out a case that these rules do not fit as a careful genealogist would, and write that reasoning into the finding's argument.

Read [references/identity-tools.md](references/identity-tools.md) before the first tool call in a session, and [references/correlation-edit.md](references/correlation-edit.md) before you finish an edit.

## Method

1. Read your earlier findings, notes and dispositions about this person or record.
2. Survey the tree with the tool, never by hand: call `draft_correlation` for a captured finding file, `match_record` for a record not yet captured, and `find_person` with every known fact for one person. A hand search misses spelling drift and the rivals that the tool ranks.
3. Settle each to-do that the draft lists.
4. Each rival who could be the record's person is excluded in writing, with a cited fact that the record contradicts. A rival left standing may be the record's true subject.
   - Test the record against each rival's timeline first, because a record that his life makes impossible excludes him outright. A testator has died by the date his will is proved, so a rival who lived past that date did not make the will.
   - A score margin excludes no one: exclude every candidate that scores near or above the match.
   - When the survey finds no rival near the match, record that; no exclusion is owed.
5. Run a short same-name search in the record's locality and period, and record it, when the record names its subject thinly or the tree does not aim to hold every bearer of the name.
6. Decide by the table below, settle every new person in the draft (bind them to the tree person, keep them with the relation that links them, or drop one whom only an A4 anchor ties to the family and keep the lead in a `work:` note), and apply the edit with `correlate_finding`.

## Anchors

- Rest a match on an anchor from a captured, cited record. An anchor is the evidence that ties the record to this person rather than to a namesake.
  - **A1** a stated relationship to a matched person, such as the parents a record names.
  - **A2** the family that the record names (a household, an obituary's survivors, a will's heirs) maps onto the person's tree family as a whole.
  - **A3** a spouse's name matches with one party known, or the record names the spouse's kin (an executor, a witness, a bondsman of her family).
  - **A4** name, place and compatible date alone.
- Never match on A4 anchors alone when the draft adds a link, a new person or a family fact. A4 fits every namesake, and GedFire refuses such a match.
- Write each anchor as `{class, text}`.
- Use an online tree only to find a record, never as an anchor.
- Never count a record tied to the person only through another record as support for that record: the two are one anchor, not two, and the argument would be circular.

## Decisions

| case | outcome |
| --- | --- |
| a `single` match, an anchor holds, every rival is excluded, the record supports the fact | verdict `match`; the facts stay on the tree person |
| a `single` match on anchored kin, an A1–A3 anchor, a vital fact, in scope, no plausible duplicate | verdict `match`; keep the new person with the relation that links them |
| the record contradicts a tree fact the evidence cannot settle | verdict `match`; record the conflict for review |
| no anchor, ambiguous, or the survey is incomplete | verdict `unmatched`, and name the record that would settle it; the finding stays citable |
| a person outside the study's scope | out of scope at once; never correlate or draft them |

- Before a draft adds a parent, spouse or child, search the tree for that exact name. Reuse the person who is there, or exclude him in writing: a duplicate person splits one family's evidence in two.

## Reading records

- Read a widow's surname in a marriage entry as her prior married name, not her maiden name.
- Read period terms with care: "daughter" may mean stepdaughter or daughter-in-law, "son-in-law" may mean stepson, "Jr." and "Sr." mark relative age, and "brother" and "cousin" may mean in-laws.
- Count a burial as a death; a will bounds its maker's death between its date and its proving, and an administration shows its subject dead by its date.
- Read `otherEvents` and `approximateDeath` before you call a death missing.

## Conflicts

- Weigh each conflict that `draft_correlation` lists, and any that your own notes on the record describe, by `slooth:evidence-grading`; spelling and place-form differences are not conflicts.
- Settle with `replaceHeld` or `withdraw` each tree conflict that GedFire leaves open; it replaces an uncited or lower-graded tree date that the finding excludes.
- Leave plausibility (parents' ages, event order, duplicates) to GedFire, which checks it when the change is drafted.
- Record a tree problem that the finding reveals but cannot settle where your project keeps such problems, never in a note.

## Exclusion evidence

- Correlate a record fetched to exclude a same-name runner-up to that runner-up too, as its own enrichment, when he is in the tree.
- Write an exclusion that the identity turned on in `argument.exclusions`, never in a note.