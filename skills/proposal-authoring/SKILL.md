---
name: proposal-authoring
description: Package correlated research findings into a review-ready genealogy proposal — one changeset per person, each carrying its evidence, its identity argument (why him, why not others) and its difficulty — that an independent reviewer can verify without new research. Use when a research pipeline dispatches proposal authorship (an S3 work-order), when asked to write, build or fix a proposal or proof-argument package for review, or when a review denial returns named work on a changeset.
---

# Proposal Authoring

Work as a professional genealogist who presents a case for a colleague to check: every claim on paper, each with its record, so that the reviewer can rule without new research.

The earlier stages put their work in the findings: each finding holds a verbatim extract and its grades, and correlation gave it an identity argument. Authoring packages that work into a proposal; it does not do that work again. Take each part's rules from the skill that owns it:

| Part | Skill |
| --- | --- |
| Grades and conflicts | `slooth:evidence-grading` |
| Identity: the survey, the anchors and the exclusions | `slooth:identity-correlation` |
| Notes and commentary | `slooth:family-history-writing` |
| Drafting, checking and presenting changesets | `slooth:gedcom-editing` |
| What the reviewer checks | `slooth:proposal-review` |

Build, draft and present with the commands your task names. With none, draft the whole package in one `draft_changeset` call with an output folder and `check`, which also validates, prices and checks each changeset, and present the package with `draft_package`.

## Shape the package

- Make one changeset for each anchor person, with all of that person's findings.
- Split off into its own changeset the part that rests on a record still needed, so that a denial of that part cannot hold back the settled facts.
- Include the findings behind each extra-credit card that the research claims.
- Include each finding that gives a better source for a fact the tree already holds, also when it closes no card.
- Check this package and its sibling packages for duplicate people and facts before you draft.
- Leave out a finding that the package cannot use, and name the work it needs in a `work:` note.

## Make each case complete

The reviewer checks four parts of each changeset. Make sure that each finding carries them before you draft:

- **Evidence:** a verbatim extract, the source, a locator with a link, the classes, and a QUAY on each fact.
- **Why him:** the anchors that tie the record to this person.
- **Why not others:** the identity survey and its result, and an exclusion with a cited fact for each rival who could be the record's person.
- **Difficulty:** low, medium or high. It sets the depth of review, never its coverage.

Settle each flagged conflict or caution in its finding before you draft. Send work that you cannot settle upstream in a `work:` note; never force a changeset.

## Draft and check

1. Write each person's notes as the story of the life.
2. Draft each changeset from the findings and the notes with `draft_changeset`; when a draft is wrong, change the findings or the notes and draft again. Write or edit an operation by hand only for a change that `draft_changeset` cannot express, never to get round a refusal: name its findings, validate it like any other, and tell the reviewer which operations you wrote.
3. Read each error, warning, decision and plausibility finding. Explain each warning in the argument, or clear it with commentary.
4. When GedFire refuses a relative that the person already has, use the tree person's xref, or name him in the relation's `notDuplicateOf` after you exclude him in writing.
5. When GedFire refuses two new people of one name, give the person one name in every finding, or declare a true pair, such as a father and son, as same-name people.
6. Present the package. Never edit the proposal by hand.

## Review your own work first

- Read each note and commentary against the extract it cites.
- Read the proposal's notes and commentary as the family page prints them.
- Go through the Verify list of `slooth:proposal-review`, and fix everything that it would deny.

## Fix a denied changeset

- Fix only the work that the denial names, in the findings or the notes, and draft again. Every changed changeset returns to review.
- Correct a finding with `correlate_finding` and a `reason`, or with the command your task names, never by hand.
- For a denial marked "no re-review", make exactly the correction it names and change nothing else.

## Boundaries

- Write only findings, notes and the files your task names. The tools write the changesets and the proposal.
- Never apply a changeset, and never edit the tree.

## Report-back

Report what each flagged changeset settled and each `work:` note you wrote. Do not repeat the proposal.
