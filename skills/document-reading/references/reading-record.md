# The reading record

Read this when you write a finding whose text came from a machine transcript, or from your own reading of an image. The record says who read the text and how, so that a reviewer can weigh the reading.

Put it in the finding's `meta.transcription`. GedFire does not read `meta`; the reviewer and the grade do.

```json
"transcription": { "method": "fs-fulltext-ai | nara-extracted-ai | nara-citizen-transcription | agent-image-read | human | owner",
                   "machineText": true,
                   "verifiedAgainstImage": "none | field | entry",
                   "readers": ["fs-ai", "claude-vision"],
                   "disagreements": [ { "field": "surname of decedent", "reader1": "Smyth", "reader2": "Smith" } ] }
```

## The fields

- `method`: where the text came from. A method that ends `-ai` is machine text. `nara-citizen-transcription` is a volunteer's transcription. `agent-image-read` is your own reading of the image, alone or after an index led you to it.
- `machineText`: `true` exactly when `method` ends `-ai`.
- `readers`: each reader in order, the first reader first. Name the machine reader or the index, then `claude-vision` for your own reading. A check needs two readers or more.
- `verifiedAgainstImage`: `entry` when you read the whole entry on the image, which is the rule; `field` when part of the entry could not be read, and name that part in `notes`; `none` when you read only the machine text.
- `disagreements`: each field where the readers differ, with both readings.

## The grade

- Grade your own reading of an image as an image copy, by `slooth:evidence-grading`.
- Grade unchecked machine text, and an unchecked volunteer transcription, as a derivative. Unchecked machine text holds no fact above QUAY 1.
- Never label your own reading as machine text or as the owner's.
