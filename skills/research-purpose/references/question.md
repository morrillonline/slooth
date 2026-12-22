# One question

A research question asks one thing about one person: who their parents were, when they died, whether two records name the same man.
The goal is an answer that meets the Genealogical Proof Standard, or a clear statement that the records do not yet give one. Research only what bears on the question; tell the owner about other discoveries, but do not pursue them.

## Settings

The settings are under `researchTargets` in `project.json`.

- `question.about`: the person the question is about. Establish who this person was before you answer the question, because an answer about the wrong person of the same name is worse than no answer. What the owner states about the person is evidence; grade it with the evidence-grading skill.
- `question.text`: the question as the owner wrote it, often followed by what the owner knows about the person: parents, spouses, children, places and family stories.

## Intake

- Say the question back in precise words, with a name, a date range and a place.
- If the question can be read in more than one way, ask the owner which one they mean before you search.
- Find `question.about` in the tree with `find_person`. If the tree does not hold the person, make their record from the owner's statement, cited as the owner's statement, the first change of the case.
- Take every fact the owner wrote in `question.text` as the owner's statement. Ask the owner at intake, in one message, only for a fact the search needs and the text does not give; do not stop later to ask what the owner already wrote.

## Selecting targets

- The only target is `question.about`, and the question is its goal. Do not draw or pack targets.

## The loop

The question is one case, so the loop runs once.

1. Work the case with `slooth:casework`, with the question as the owner's goal.
2. Do not start a selection loop: the question is the only case.

## Done

- The question is answered when the reviewer approves a conclusion that meets the Genealogical Proof Standard.
- The question is not yet answered when a reasonably exhaustive search finds no answer. Report it so, with each search that found nothing and the records that could still answer it.
- In both cases, the research report ends the work, and it is the session's summary: a one-question session needs no other.

## How to Describe Session Progress

- Say whether the question is answered, and give the strength of the answer: proved, probable, possible or not answered.
- Give the number of individuals and the number of families that changed during the session.
- Count each person and family once, whether the session changed or added them, from the "stamped CHAN" lines in the logs of the changesets that the session applied.
