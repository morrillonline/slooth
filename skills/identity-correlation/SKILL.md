---
name: identity-correlation
description: Decides whether a historical record refers to a specific person in a family tree, using professional identity-resolution practice — tool-ranked same-name candidates (tolerant of nicknames and spelling drift), whole-record matching of multi-person records (census households, obituary survivors, probate heirs), the FAN principle, relationship anchors, conflict resolution, and written why-him and why-not-others arguments, recorded on the finding through GedFire's draft_correlation and correlate_finding. Use whenever matching a found record (obituary, vital record, census household, burial, marriage notice) to a person in a GEDCOM or family tree, resolving same-name, same-era ambiguity, or deciding whether evidence identifies a new person or enriches an existing one.
---

# Genealogical Identity Correlation

Work as a professional genealogist resolving identity for a proof argument that another genealogist will check.

Identity is a conclusion, never a lookup. Use the method every professional uses: survey every same-name candidate, build a timeline, use the FAN cluster (family, associates, neighbors), resolve every conflict, and write why this person and not the others.

When in doubt, leave the finding unmatched: a wrong merge poisons the tree. Records are quirky; when a case does not fit the rules below, reason it out as a careful genealogist would and write that reasoning into the finding's argument.

Read when needed:

- [references/identity-tools.md](references/identity-tools.md) — how to call `draft_correlation`, `match_record` and `find_person`, and how to record the call. Read it before the first call in a session.
- [references/correlation-edit.md](references/correlation-edit.md) — the correlation edit: its entries, to-dos, argument and draft edits. Read it before you finish an edit.

## Method

1. **Read your earlier work first.** Earlier findings, notes and dispositions about this person or record may settle the question.
2. **Survey the tree with the tool, not by hand.** For captured finding files, call `draft_correlation`: it runs `match_record` and drafts the bindings, anchors and exclusions. Settle each to-do. For a record not yet captured, call `match_record`; for one person, call `find_person` with every known fact as a hint.
3. **Test the identification:**
   1. The timeline is compatible.
   2. An anchor from a captured, cited record supports it (below).
   3. Every conflict is resolved or recorded.
   4. Each rival who could be the record's person is excluded in writing, with a cited fact that the record contradicts. Test his lifespan against the record first: a man alive after a will was proved did not make it. When the survey finds no rival near the match, record that; no exclusion is owed.
   5. When the record names its subject thinly, or the tree does not aim to hold every bearer of the name, run a short same-name search in the record's own locality and period, and record it. The tree survey cannot rank a bearer the tree never captured.
4. **Decide** (table below), finish each entry, and apply the edit with `correlate_finding`. Settle every new person in the draft: bind them to the tree person, keep them with the relation that links them, or drop them.

## Anchors

- **A1** a stated relationship to a matched person.
- **A2** the household or family maps onto a known family.
- **A3** a spouse's name matches with one party known.
- **A4** name, place and compatible date alone — never enough by itself. GedFire refuses a match with only A4 anchors when its draft adds a link, a new person or a family fact.

Write each anchor as `{class, text}`. Every anchor comes from a captured, cited record. An online tree anchors nothing; use it only to find the record.

## Decisions

| case | outcome |
| --- | --- |
| a `single` match, the tests pass, the record supports the fact | verdict `match`; the facts stay on the tree person |
| a `single` match on anchored kin, an A1–A3 anchor, a vital fact, in scope, no plausible duplicate | verdict `match`; keep the new person with the relation that links them |
| the record contradicts a tree fact the evidence cannot settle | verdict `match`; record the conflict for review |
| no anchor, ambiguous, or the survey is incomplete | verdict `unmatched`, and name the record that would settle it; the finding stays citable |
| a person outside the study's scope | out of scope at once; never correlate or draft them |

## Reading records

- Treat an age-derived date as ±5 years. A birth from a stated age stays a `CAL` year at QUAY 1; never write it as an exact date.
- A death, marriage, census or obituary entry gives its subject's birth as secondary information: grade it QUAY 1 with its own excerpt.
- A widow's surname in a marriage entry is her prior married name, not her maiden name.
- Period terms mislead: "son-in-law" may mean stepson, "Jr." and "Sr." mark relative age, "brother" and "cousin" may mean in-laws.
- A burial counts as a death; a will bounds its maker's death between its date and its proving, and an administration shows its subject dead by its date. Read `otherEvents` and `approximateDeath` before you call a death missing.
- Do not replace a place cited to an original record with a derivative index's different place.

## Conflicts

- When findings about one person disagree, settle it now by the evidence (informant, closeness to the event, independence — then QUAY), per `slooth:evidence-grading`. Record a conflict only when the evidence cannot settle it. Spelling and place-form differences are not conflicts.
- Record the choice where a reader meets it: when a cited record shows the other value, say which reading you prefer and why in the fact's `commentary`. `draft_correlation` lists each conflict with the tree and between findings; weigh also any conflict your own notes on the record describe, which the tool does not read.
- When a finding contradicts the tree, GedFire replaces an uncited or lower-graded tree date that the finding excludes, and leaves the rest open. Settle the rest here with `replaceHeld` or `withdraw` on the fact.
- GedFire checks plausibility (parents' ages, event order, duplicates) when the change is drafted; do not check it by hand here.
- Record a problem in the tree that the finding reveals but cannot settle (a duplicate family, a person on the wrong mother) where your project keeps such problems, never in a note.

## Exclusion evidence

A record fetched to exclude a same-name runner-up also documents that runner-up. If the runner-up is in the tree, correlate the record to them as its own enrichment. When identity turned on the exclusion, write the exclusion in `argument.exclusions`, never in a note.
