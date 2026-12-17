# Review and denials

Read this at the case's review, and whenever a review returns a denial.

## The review

- Dispatch `slooth:adjudicator` with a task that names the proposal, its changeset files, its finding files and its dead ends. It writes one verdict for each changeset under `## Adjudication` in the proposal, by `slooth:proposal-review`.
- The verdicts are **approve**, **deny — wrong**, which ends the changeset, and **deny — incomplete**, which names the missing work. A denial marked `no re-review` names an exact correction that needs no second review.
- Treat a review without its spot-check bullet as incomplete, and dispatch it again.
- On a **FABRICATION ALERT**, apply nothing, and tell the owner at once the finding and what its source shows.
- When the case has nothing to draft, write the proposal as `cases/<case>/proposal/proposal.md`: the question, each numbered conclusion with its proof argument and citations, and the searches that found nothing.
- Tell the adjudicator in its task to rule on each numbered conclusion as on a changeset. A conclusion that the question is not yet answered can be approved when the searches support it.
- When a review stops part way, keep the verdicts that it wrote, and dispatch a fresh reviewer for the changesets without one.

## Denials

Resolve every denial before you give the answer. Never apply a denied changeset.

1. **Wrong:** cite that finding no more. The denial in the proposal is its record.
2. **Incomplete, a new record is needed:** search for the record inside the budget. With none found, write a `work:` note on the findings that names the record, and report the work as open.
3. **Incomplete, no new record is needed:** correct the findings with `correlate_finding` and a reason, draft the denied changesets again, and have them reviewed again. The reviewer checks only the named work and what changed.
4. **Incomplete, `no re-review`:** make exactly the named correction, and draft the fix package with `draft_package` and `replaces`.
   When its list of changed claims shows only that correction, write `- **approve <N>** — carried from <proposal> changeset <M>: only the named correction changed.` under its `## Adjudication`. Otherwise dispatch a reviewer.
5. **A second denial of the same changeset:** ask the owner.

## Fix passes

- Draft again only the denied changesets, in a fix folder of their own, with `draft_package` and `replaces` naming the denied proposal. Never draft an approved changeset again: apply it from the proposal that approved it.
- Record each denial, its fix and its new verdict in the plan's log.
