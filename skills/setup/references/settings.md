# project.json — the research plan

Every Slooth project folder (the folder Claude was started in) has two files at its root, side by side, with fixed names:

- `master.ged` — the master tree. `masterGedcom` records its full path.
- `project.json` — this research plan. Only setup writes it; every other Slooth skill reads it.

Never rename or move either file, and never look for them anywhere else.

```json
{
  "slooth": 1,
  "project": "The Ashby family of Essex County",
  "masterGedcom": "C:\\Genealogy\\Ashby project\\master.ged",
  "researchTargets": {
    "purpose": "ancestors",
    "importGedcom": {
      "path": "C:\\Genealogy\\ashby.ged",
      "status": "imported",
      "importedOn": "2026-12-12"
    },
    "startingPoint": {
      "person": { "name": "Sarah Ashby", "born": "about 1790", "died": "12 Mar 1861" },
      "father": { "name": "John Ashby", "born": "1762", "died": "1823" },
      "fathersFather": { "name": "Thomas Ashby", "born": null, "died": "1790" },
      "fathersMother": null,
      "mother": { "name": "Mary Hale", "born": "about 1765", "died": null },
      "mothersFather": null,
      "mothersMother": null
    },
    "ancestor": null,
    "spouse": null,
    "applicant": null,
    "question": null,
    "generations": 6,
    "surnames": [
      { "name": "Ashby", "spellings": ["Ashbee", "Asby"] },
      { "name": "Hale", "spellings": ["Haile"] }
    ]
  },
  "familySearch": true
}
```

A **person** is `null` or `{ "name", "born", "died" }`: `name` is a required string; `born` and `died` are dates as the user wrote them (exact or approximate), or `null`.

| Field | Type | Rule |
|---|---|---|
| `slooth` | number | Always `1`, the version of this format. |
| `project` | string | Required, not empty. |
| `masterGedcom` | string | Required. Full path of `master.ged` in the project folder, set by setup (the user cannot edit it). |
| `researchTargets` | object | Always has every key below. A key the purpose does not use is `null` (`surnames` is `[]`). |
| `researchTargets.purpose` | string | The kind of research, which decides who Slooth looks for and what counts as done. One of the purposes in the next table. |
| `researchTargets.importGedcom` | object or `null` | A GEDCOM file imported into `master.ged` one time, for any purpose. `null` when there is none. Afterwards Slooth works only in `master.ged` and does not pick up later changes to this file. Slooth reads this file and never writes to it. |
| `researchTargets.importGedcom.path` | string | Required. Full path of the file, ending in `.ged`. |
| `researchTargets.importGedcom.status` | string | `pending` until the import is done, then `imported`. Only the import sets `imported`. Never import a file whose status is `imported` again. |
| `researchTargets.importGedcom.importedOn` | string or `null` | The date of the import as `YYYY-MM-DD` when `status` is `imported`; otherwise `null`. |
| `researchTargets.startingPoint` | object or `null` | Has the seven keys `person`, `father`, `fathersFather`, `fathersMother`, `mother`, `mothersFather`, `mothersMother`, each a person. |
| `researchTargets.ancestor` | person | The ancestor whose descendants are traced, or the ancestor a lineage proof reaches. |
| `researchTargets.spouse` | person | The ancestor's spouse, when descendants of one couple are traced. |
| `researchTargets.applicant` | person | The living person a lineage proof starts from. |
| `researchTargets.question` | object or `null` | `{ "about": person, "text": string }`: the person the question is about and the question as the user wrote it. Both are required. |
| `researchTargets.generations` | number or `null` | Whole number from 1 to 30: how many generations back (ancestors) or forward (descendants) to research. `null` for no limit. |
| `researchTargets.surnames` | array | Each `name` is required; `spellings` is an array of other spellings, which may be empty. For `ancestors` and `descendants` it is a surname restriction: Slooth researches only people born with these surnames, and their spouses, and an empty array follows every line. For `surnameStudy` it lists the surnames studied. |
| `familySearch` | boolean | `true`: the user has a FamilySearch account and signs in to it in Claude's browser. Slooth uses the free sites listed on the page without an account in every case. |

Each purpose uses these fields; every other field in `researchTargets` except `importGedcom` is `null` (or `[]`):

| `purpose` | Research | Required | Optional |
|---|---|---|---|
| `ancestors` | Work back from one person through all their lines. | `startingPoint` with `person` | the other six relatives, `generations`, `surnames` |
| `descendants` | Work forward from an ancestor or couple. | `ancestor` | `spouse`, `generations`, `surnames` |
| `surnameStudy` | Everyone who bore the surnames, related or not, and their spouses (a one-name study). | `surnames`, at least one | none |
| `lineage` | Prove each generation from the applicant to the ancestor, for a lineage society. | `applicant`, `ancestor` | none |
| `question` | Answer one question about one person. | `question` | none |

Refuse a file that breaks a rule: name the rule and run setup again. Never guess a missing or malformed value.
