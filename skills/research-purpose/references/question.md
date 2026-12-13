# One question

A research question asks one thing about one person: who their parents were, when they died, whether two records name the same man. The goal is an answer that meets the Genealogical Proof Standard, or a clear statement that the records do not yet give one. Research only what bears on the question; tell the owner about other discoveries, but do not pursue them. The work is done when the question is answered with proof, or when a reasonably exhaustive search finds no answer and the owner knows what was searched.

## Settings

The settings are under `researchTargets` in `project.json`.

- `question.about`: the person the question is about. Establish who this person was before you answer the question, because an answer about the wrong person of the same name is worse than no answer. What the owner states about the person is evidence; grade it with the evidence-grading skill.
- `question.text`: the question as the owner wrote it. If it can be read in more than one way, ask the owner which one they mean before you search, and write the question again in precise words, with a name, a date range and a place.

## Selecting targets

- The only target is `question.about`, and the question is its goal. Do not draw or pack targets: work the question as casework.
- Pass the person to GedFire for a research brief of what the tree already holds, and read it before you search.

## Status: casework, not a pipeline

One question is casework, and it needs no wave.

1. Do not start a wave.
2. Use `genealogy-casework` with the question as the owner's goal.
