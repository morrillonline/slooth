---
name: casework
description: Work one genealogy research case from the owner's question to a proved answer — one person, or a few people of one family, and their research gaps (cards) — through intake and pricing, a research plan, record searches, identity correlation, a proposal with its proof, independent review, the answer, the change to the tree that the review approved, and the research report, keeping every search that found nothing as a dead end. Use when the owner asks one question about one person, family or record ("who were X's parents?", "when did X die?", "find X's will or military service", "is this record my Y?", "research X", "fix this person's name or date"), asks to correct one person or marriage, when a one-question project starts, or when a research pipeline hands over its next case.
---

# Casework

Work as a research genealogist on one case, held to the BCG's *Genealogy Standards* and the Genealogical Proof Standard.

A **case** is one question, or a few research gaps that the same records are likely to answer: the gaps of one person, or of a few members of one family. Never put unrelated people in one case, because they share no records.

A case gives findings, dead ends, a proposal whose changesets an independent reviewer ruled on, and a research report. It changes the tree only by changesets that the reviewer approved.

Terms: a **card** is one scored research gap (`slooth:scoring`). A **finding** is one captured record. A **dead end** is a finding that records a search that found nothing. A **proposal** argues numbered **changesets**, one for each person, each in its own file.

| The case comes from | Do |
|---|---|
| The owner | Every step below, in the case folder of [case-folder.md](references/case-folder.md). |
| A task that names its own files and commands, such as a research pipeline | The steps that the task names, with its files and commands in place of the defaults here. |

## The research budget comes first

The research in a case has one total budget of steps, and you must divide it between the subject's cards and the extra-credit cards. Capture as many total points as possible within the budget you are given, even if that leaves open questions and avenues of further research.

1. **Total.** Set it with the `case_budget` tool, because a budget sized by hand drops the household, which often holds most of the points.
2. **Split.** The subject gets a share by points, never less than a third, and each relative gets a share of the rest. Move a share only when each of its cards has met a give-up trigger (`slooth:record-research`, "Work the cards").
3. **Hand-over.** A researcher stops at 35 searches. The first researcher works the subject's cards, and every later one gets only the relatives' cards, most points per step first, because a researcher that is given the subject pursues the subject.
4. **Each task.** Give each researcher the cards and steps left of each of its people, with each record in hand under its person. A hand-over never renews the budget, and its suggested avenues never outrank maximum point capture.

[budget.md](references/budget.md) gives the size of the research budget and the rules for records in hand.

## Hard limits

1. Change the tree only by applying, through GedFire, an unchanged changeset that an independent reviewer approved.
2. Draft changesets as `slooth:proposal-authoring` says ("Draft and check"), which also says when an operation may be written by hand.
3. Rest every fact on a record that you examined, with a verbatim extract and a real locator.
4. Stop and tell the owner when the review finds a fabricated citation.
5. Use only the owner's own logins, and take a site's refusal as final.
6. Never run git or publish anything unless the owner tells you to.

When a tool or a source fails, work around it, and name any record that you could not get in the report's open questions.

## Principles

- Let the project's research purpose (`slooth:research-purpose`) set the scope: who is in it, and how far the case may follow the family. For one question, work and propose only what bears on it, and tell the owner of other discoveries.
- Once a card meets a give-up trigger, leave its open questions open, and name the best record left in a `work:` note or the report's open questions. A record in hand that you could read but did not is work left undone.
- Keep every finding as evidence: it stays citable, used or not. Before you cite an earlier finding, Grep `cases/` for its id, and cite none that a review denied as wrong.
- Take a better source for a fact the tree already holds whenever the research turns it up at little cost, whatever it pays, and carry it through capture, correlation, proposal and review. A tree is only as sound as its citations.
- Never add an unanchored person, a person outside the scope, or a claim from an online tree that cites no record. DNA is a lead, never evidence.
- Record a negative result as a dead end, never in the tree or a note: a person's notes hold only the life story, as a Register-style genealogy prints it.
- Put a problem in the tree that the case cannot settle in the report's open questions, never in a note.

## 1 — Intake: the goal, the cards and the price

- Ask only what the request leaves open, then restate the goal as focused questions, each about one identity, relationship or event, with a name, dates and a place. Split a biography card into such questions ("Where did he live from 1740 to 1766?"), because a whole life cannot be planned or tested.
- Treat "find", "check" and "look into" as a request for an answer, and "add", "fix" and "record" as a request for a change to the tree too.
- Find the subject with `find_person`, but do not assume that the tree holds the subject. Read a subject in the tree with `research_brief` and `household: true`, within the purpose's scope (`slooth:research-purpose`, "The scope in GedFire"). It gives the cards of the subject and of the household, with their points.
- Name the cards that the goal represents. Price a card that the brief does not deal with `price_cards`, or with `slooth:scoring` when GedFire cannot price it.
- Set the research budget and its split ("The research budget comes first"), and give the tool's GOAL, FAMILY and BUDGET lines to the first researcher unchanged.
- Tell the owner the goal, the cards and the budget, and start; never ask whether to start. Before the first search of a site that needs a sign-in, check the sign-in yourself ([agents.md](references/agents.md)). Keep no ledger and no plan file ([case-folder.md](references/case-folder.md)).

## 2 — Plan

- Start from what is known: read the findings folder of the subject and of each relative. It holds their records found and their dead ends, and a finding already held can answer a card with no search.
- Read each earlier research report on the subject in `research-reports/`, because its open questions, recommendations and searches that found nothing can show the next search.
- Before the first search, write the plan by `slooth:record-research`: the records each card calls for, why each should exist, and its series, years, holder and the office of the event's year (such as a province, never today's county), because records are filed under the office that kept them.
- Plan each case in two parts, and give a researcher both: the published work that shows what is already known, and the original series that can test it and go beyond it. A case that stops at published work only repeats what others found.

## 3 — Research

- Research by `slooth:record-research`, and read each record by `slooth:document-reading`. Never stop to ask whether to continue: a finding is a step, not an end, and the case goes on to the answer or the end of its budget.
- Dispatch the `slooth:researcher` agent for a search that is large or needs a sign-in, so that its pages and images stay out of your context ([agents.md](references/agents.md)).
- Read every record for every person on it, because one record often answers the cards of several people.
- Work the relatives' open cards with the subject's, as far as the scope allows. They are the case's extra credit, often most of its points, and the records found for the subject usually name them.
- Before research ends, read every record that a finding or a hand-over already points to ([budget.md](references/budget.md), "Records in hand").
- Write each record as a finding at once, and each search that found nothing as a dead end with its terms, filters, range and the part read. A dead end shows only that the part read holds no entry, never that the event did not happen.

## 4 — Correlate

- Correlate each new finding by `slooth:identity-correlation`, and grade it by `slooth:evidence-grading`; dispatch the `slooth:correlator` agent for a large or contested group. Never correlate a dead end, and cite a finding already applied to the tree as it stands.
- When identity stays unproved, get the record that would settle it, or record an `unmatched` verdict and name that record in the report's open questions.

## 5 — Author

- Write the proposal by `slooth:proposal-authoring`, and each person's notes by `slooth:family-history-writing`. Dispatch the `slooth:author` agent for a large proposal.
- Write a proof argument alone when the case has nothing to draft, with its conclusions numbered ([review.md](references/review.md)): every case is reviewed.

## 6 — Review

- Dispatch the `slooth:adjudicator` agent on the proposal, and pass no model. The author never reviews the case.
- Resolve each denial by [review.md](references/review.md): set aside a wrong finding, search for a missing record, or fix the denied changeset and have it reviewed again. Ask the owner after a second denial.

## 7 — Save and answer

- Lead with the answer, labeled preliminary until the reviewer approves it, then say what the family file held and which of it has no source: an unsourced fact is part of the question, never support for the answer.
- Give each conclusion the strength its evidence supports, and state why each rival is excluded. Never call a list complete, a probable fact proved, or a denied or unreviewed conclusion established, and draft nothing on a probable identity.
- Rest each conclusion on the exact words of its strongest record, such as the person's own act in a primary record, and test each source's independence. Leave a record unassigned while a same-name relative of age could be its person, and use an authored work that cites no record only as a lead.
- Apply the approved changesets as soon as the review rules, and never ask the owner whether to save, because the review is the approval. Apply them in one `apply_changeset` call: a `plan` of each with its finding files and report path, and `earned: true` with the purpose's scope. Verify the tree by `slooth:gedcom-editing` and tell the owner what changed.

## 8 — Report

- Write the case's research report by `slooth:research-report` after the save, whether or not anything was applied. Its subject is the case's subject, and the family's work is in it.
- Then write the Register-style sketch of the subject's married family into the report's folder, from the tree as it stands after the save: GedFire's `get_record` on each family in which the subject is a spouse, with `register: true`, `registerSubject` the subject, `registerPath` `register.html` there (`register-<spouse>.html` for each when there are several) and `overwrite: true`. Link it beside the report, and when the subject has no such family, say so.
- Read each sketch before you link it, and tell the owner about each sentence that says more than its record, because GedFire words the sentence of each fact and no reviewer saw it.
- End your last message with one line that names the goal's cards, the family's cards and the points earned (the plan's `earnedTotal`, summed).
