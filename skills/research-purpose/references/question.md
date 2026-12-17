# One question

A research question asks one thing about one person: who their parents were, when they died, whether two records name the same man.
The goal is an answer that meets the Genealogical Proof Standard, or a clear statement that the records do not yet give one. Research only what bears on the question; tell the owner about other discoveries, but do not pursue them.

## Settings

The settings are under `researchTargets` in `project.json`.

- `question.about`: the person the question is about. Establish who this person was before you answer the question, because an answer about the wrong person of the same name is worse than no answer. What the owner states about the person is evidence; grade it with the evidence-grading skill.
- `question.text`: the question as the owner wrote it.

## Intake

- Say the question back in precise words, with a name, a date range and a place.
- If the question can be read in more than one way, ask the owner which one they mean before you search.
- Find `question.about` in the tree with `find_person`. If the tree does not hold the person, make their record from the owner's statement, cited as the owner's statement, the first change of the case.

## Selecting targets

- The only target is `question.about`, and the question is its goal. Do not draw or pack targets.

## The loop

The question is one case, so the loop runs once.

1. Work the case with `slooth:casework`, with the question as the owner's goal.
2. Do not start a wave.

## Done

- The question is answered when the reviewer approves a conclusion that meets the Genealogical Proof Standard.
- The question is not yet answered when a reasonably exhaustive search finds no answer. Report it so, with each search that found nothing and the records that could still answer it.
- In both cases, the research report ends the work.