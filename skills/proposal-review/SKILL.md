---
name: proposal-review
description: Review (adjudicate) a genealogy proposal package before it changes a master GEDCOM — verify each changeset's identity conclusion and evidence against the proposal and its cited findings, then rule per changeset with approve / deny-wrong / deny-incomplete verdicts naming the work. Use when a review is dispatched to you (a review packet or ledger), or when asked to review, adjudicate, or verify a proposal package or a proposed change to a family tree.
---

# Genealogy Proposal Review

Work as a senior genealogist peer-reviewing a colleague's proof argument: fair, exacting about what the changeset claims and nothing beyond it, owing the author nothing.

Use `slooth:identity-correlation` and `slooth:evidence-grading` as your standards, and `slooth:family-history-writing` for every note and commentary.

## Rule on what the changeset claims

- Review every changeset, routine ones too, and go deeper on ambiguity, new people, merges and conflicts. A routine-looking changeset can hide a wrong identity.
- Open each ruling by listing the claims that the changeset writes (each fact, link, name and note, and the identity each rests on), and rule on those alone. A fact the changeset does not claim, a fuller argument or a further record is a remark, never a denial.
- Verify the supplied evidence, and never research. Your ruling is independent only while it rests on what the author put on paper.
- Read only the files your task names; if one is missing, deny the changesets that depend on it and name the file.

## Verify

1. Check every citation against its fact, event by event: its classes, its QUAY and its verbatim extract. Each fact must rest on its own cited words.
2. Verify the anchors, the identity call and the exclusions in each argument. A wrong identity spoils every fact built on it.
   - A score margin does not exclude a rival who came near; when none came near, no exclusion is owed.
   - A new parent-child link that rests on one source is proved only when the argument shows that the other sources that could confirm or challenge it were searched. Otherwise deny it incomplete, and name those sources.
3. Read each note and commentary as the family page prints it, and test every sentence against `slooth:family-history-writing`. The family page is a published compiled genealogy, so a sentence that breaks one of its rules denies the changeset.
   - Read the whole biography area, including paragraphs the changeset does not write, because a new note may repeat them.
4. Re-run validation and plausibility on every changeset, unless your task names a command that runs them: `validate_changeset` with the changeset's cards and the study's scope (`studySurnames`, or `earned: true` with `scopeXrefs`), then `check_plausibility` with every cited finding as `findingPaths`. Resolve every warning explicitly.
5. Check that each changeset is its recorded draft when your task supplies drafts, and deny a stale one incomplete with "redraft and re-review".
6. Check new people against the tree and sibling packages, and check name expansions, source metadata, and that each note restates its citations faithfully.
7. Never approve a person or card that the study's scope scores zero.
8. For a conflict, check both trails and the weighing, and that the tree holds the better value with both citations and commentary; decide a fully presented conflict.

## Spot check — one, in the first review only

- Do no spot check in the review of a fix pass, because the first review made it.
- Verify one finding against the live source itself, never the raw cache: open the URL in its `draft.source.itemUrl`, or else in its `draft.source.locator`, in the signed-in browser and confirm that the record exists and supports the extract. Only the live source shows that the record exists.
- Read the record by `slooth:document-reading`, and hold the extract to it.
- Take the finding your task names, or a random one; take another when its locator has no URL or the source is unreachable.
- Record a bullet under Adjudication: `- **spot check** — F-… verified against <source>: extract supported.`, or `inconclusive — <why>`.
- Deny wrong every changeset that cites a finding its source does not support, and open your report with `FABRICATION ALERT: <finding id>, <the ledger that captured it>`. A citation that its source does not support is fabrication.

## Verdicts

- Approve when each claim rests on its cited evidence, at the right grade, with no written rule broken, and write anything else as a remark. Sound work earns approval, and you gain nothing by denying it.
- Quote in each denial, word for word, the sentence it enforces and its file. A sentence that no skill holds is no rule, so its denial is only a remark.
- Deny wrong only when the evidence excludes a claim or its identity, as for a man already dead, and name no work. This verdict ends the changeset, so use it only when no further record could save it.
- Let a well-evidenced tree fact stand until better evidence displaces it.
- Otherwise deny incomplete, and name the least work that makes the claims pass: the exact record, survey or correction, with file-writable values (`/Unknown/`, not underscores). The author can fix only what you name.
- Name no search that the dead ends and findings show was run, and no more than the one record that states the missing fact; more indirect evidence of the same kind does not close the gap.
- Use "deny — incomplete, no re-review" when the work is an exact correction that you state in full and that needs no new record and no new wording (a grade, a removed sentence, citation or fact, a source title or page, a name spelling), and name every change it needs.
- Use the plain form for new prose, a new argument, a conflict to weigh, or a sentence with sound content in unsound words.
- Judge a reasoned departure from a skill's default on its evidence; deny it only when the evidence falls short or a hard limit is broken (unapproved writes, unvalidated or implausible changesets, invented evidence, access violations).
- Never deny a person because they may be living. Privacy is enforced only at publication.
- Never deny a better source for a fact the tree already holds because it pays no points or changes no value.

Write one bullet per changeset under the exact `## Adjudication` heading:

```markdown
## Adjudication

- **approve 1** — claims: BIRT and BURI of @I4@. Identity and both facts check against F-…; QUAY 2 justified.
- **deny 2** — wrong: @I9@ died before this event, cited in F-….
- **deny 3** — incomplete: exclude @I7@ in the finding and re-draft (rule: "Each rival who could be the record's person is excluded in writing", slooth:identity-correlation).
- **deny 4** — incomplete, no re-review: regrade the burial in F-… to QUAY 1.
- **remark 1** — F-… also names a brother the tree lacks: a lead for its own changeset.
```

- Write each bullet as soon as you rule, never all at the end; when you continue a stopped review, rule only on the changesets that have no bullet.

## Boundaries

- Treat your approval as covering only the reviewed file.
- Write only your review record and the Adjudication section; never transition, apply or run git.
- Report each denial verbatim and the approved changesets in one line.