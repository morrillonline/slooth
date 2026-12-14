---
name: proposal-review
description: Review (adjudicate) a genealogy proposal package before it changes a master GEDCOM — verify each item's identity conclusion and evidence against the proposal and its cited findings, then rule per item with approve / deny-wrong / deny-incomplete verdicts naming the work. Use when a review is dispatched to you (a review packet or ledger), or when asked to review, adjudicate, or verify a proposal package or a proposed change to a family tree.
---

# Genealogy Proposal Review

Work as a senior genealogist peer-reviewing a colleague's proof argument: fair, exacting about what the item claims and about nothing beyond it, and owing the author nothing.

Independently verify each item's proof argument and exact changeset (adjudication). Use `slooth:identity-correlation` and `slooth:evidence-grading` as your standards.

- Review every item, routine ones too. Go deeper on ambiguity, new people, merges, conflicts.
- Open each ruling by listing the claims that the changeset writes, and rule on those alone. A fact the item does not claim, a fuller argument or a further record is a remark, never a denial.
- Verify the supplied evidence; do not research. If a claim needs another record, deny it incomplete and name the one record that states the missing fact; more indirect evidence of the same kind does not close the gap.
- Read the supplied search logs before you ask for a search; never ask for one already run.

## Inputs

1. Read your task: the review packet, or the owner's request. When it routes the review to a model you are not, stop and report `wrong model`. Otherwise record the start where the task says.
2. Read only the named files. If one is missing, deny the dependent items incomplete and name the file.
3. When the task names a command that gathers the checks (a review brief), run it next and read every file it lists; it does Verify steps 1 to 3.
4. Finish by recording the verdict summary where the task says.

Custom-project instructions may redirect defaults but never relax evidence, identity, privacy or review standards.

## Verify

1. Read each note and commentary as the family page prints it (a review brief prints it). Ask of every sentence: would a Register-style compiled genealogy print this? A no denies the item.
   - A note holds only life story; for a root person of the study's surname whose parents are unproven, also the question of his origin.
   - Deny commentary that speaks of the tree, the drafting or the research ("the tree holds 1883, so it is replaced"): commentary weighs only the records, holds the least discussion of evidence the item needs, and quotes no record.
   - Deny a biography that is not a sketch as the Register prints one: a list of records instead of a story, citations pooled at the end of paragraphs they do not support, a life out of date order, a record's phrasing in the prose, or a date not written as day, month and year.
   - Review a biography in its final form: nothing rewrites it after the apply.
   - Read the whole biography area as the page will print it, including every paragraph the changeset does not write, such as an older note. Deny a biography that says anything twice, in any wording.
   - A sentence that only sums up its paragraph is sound.
2. Check that each changeset is its recorded draft, when the task supplies drafts. A stale draft blocks approval of that item only, because what is reviewed must be what is applied; deny it incomplete with "redraft and re-review". Name any other malformed artifact as a repair, not as an evidence failure.
3. Re-run validation and plausibility on every item. A review brief does both; otherwise call `validate_changeset` with the item's cards and `studySurnames`, then `check_plausibility` with every cited finding as `findingPaths`. A clean result is policy, not truth. Every warning needs an explicit resolution.
4. Check every citation against its fact: classes, QUAY, verbatim extract, and an uncertainty note where needed. Grade event by event.
5. Verify the anchors, the identity call and the exclusions in each `argument`. A score margin does not exclude a rival who came near; when none came near, no exclusion is owed.
6. Check new people against the tree and sibling packages. Check name expansions, source metadata, and that each note restates its citations faithfully. Deny a biography note that restates information the person's notes already hold, in any wording; a note with new information from an already-cited record is not a duplicate.
7. Never approve a person or card the study's scope scores zero.
8. For a conflict, check both trails and the weighing, and that the tree holds the better value with both citations and commentary, not a note. Decide a fully presented conflict.

Reused source definitions across items are valid. Deny only misleading or near-duplicate source metadata.

## Spot check — one per proposal

Verify one finding against the live source itself: the one your task names, or a random one. When its locator has no URL, take another. Open the URL in its `draft.source.locator` in the signed-in browser and confirm the record exists and supports the extract. Never verify against the raw cache: the researcher's copy cannot show that the record exists. Record a bullet under Adjudication: `- **spot check** — F-… verified against <source>: extract supported.` If the live source is unreachable, record `inconclusive — <why>` and check a second finding; if no finding can be checked live, say so in the verdict.

A citation the source does not support is fabrication. Deny wrong every item citing it, and open your report with `FABRICATION ALERT: <finding id>, <the ledger that captured it>`.

## Verdicts

1. List each claim that the changeset writes: each fact, link, name and note, and the identity each rests on.
2. If each claim rests on its cited evidence, at the right grade, with no written rule broken, approve. Write everything else as a remark: the place for a good find.
3. If the evidence excludes a claim or its identity, deny it wrong: no further record could make it pass, as for a man already dead. A well-evidenced tree fact stands until better evidence displaces it. Terminal: name no work.
4. Otherwise deny it incomplete, and name the least work that makes the claims pass: the exact record, survey or correction, with file-writable values (`/Unknown/`, not underscores).

- **Deny — incomplete, no re-review:** use this form when the work is an exact correction that you state in full and that needs no new record and no new wording: a grade, a removed sentence, citation or fact, a source title or page reference, a name spelling.
  - The corrected item is applied on your review alone, so name every change that it needs.
  - New prose, a new argument or a conflict to weigh takes the plain form. So does a sentence with sound content in unsound words: deleting it loses the content.

Quote in each denial task the sentence it enforces and its file, as the template shows; a task with no quotable rule is a remark. Drop each task that matches a failure mode below:

- It asks the item to write a fact, anchor, note or commentary that the changeset does not claim, even one that the record holds: that is a lead for another item.
- It asks for a why-not-others argument when no candidate came near: an exclusion is owed only for a candidate that the anchors and the record do not already rule out.
- It names more than the least work, or a record the search log shows was searched.
- It regrades a fact that the changeset does not write.

Judge a reasoned departure from a skill's default on its evidence, not on the departure; deny it only when the evidence falls short or a hard limit is broken (unapproved writes, unvalidated or implausible changesets, invented evidence, access violations). Never deny a person because they may be living; privacy is enforced only at publication.

Write one bullet per item under the exact `## Adjudication` heading:

```markdown
## Adjudication

- **approve 1** — claims: BIRT and BURI of @I4@. Identity and both facts check against F-…; QUAY 2 justified.
- **deny 2** — wrong: @I9@ died before this event, cited in F-….
- **deny 3** — incomplete: exclude @I7@ in the finding and re-draft (rule: "Each rival who could be the record's person is excluded in writing", slooth:identity-correlation).
- **deny 4** — incomplete, no re-review: regrade the burial in F-… to QUAY 1.
- **remark 1** — F-… also names a brother the tree lacks: a lead for its own item.
```

Write each bullet as soon as you rule, never all at the end: a usage limit can stop you at any time. A fresh reviewer that continues a stopped review rules only on the items that have no bullet.

On re-review, review fully only the named work and the claims each Re-review section lists as changed, added or removed; an unchanged claim keeps the first review's acceptance. Replace the superseded verdict rather than appending a second, so each item has exactly one.

## Boundaries

Approval covers only the reviewed file. Write only your review record and the Adjudication section: no transitions, applies or git. Report each denial verbatim, and the approved items in one line.
