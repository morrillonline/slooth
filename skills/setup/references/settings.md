# project.json — the research plan

Every Slooth project folder (the folder Claude was started in) has two files at its root, side by side, with fixed names (Slooth connects GedFire to the tree once setup makes it):

- `master.ged` — the master tree. `masterGedcom` records its full path.
- `project.json` — this research plan. Only setup writes it; every other Slooth skill reads it.

Photos and other media that the tree links to are in `media/`, beside `master.ged`.

Never rename or move either file, and never look for them anywhere else.

```json
{
  "slooth": 1,
  "project": "The Ashby family of Essex County",
  "masterGedcom": "C:\\Genealogy\\Ashby project\\master.ged",
  "website": "ashbyfamily.org",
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
    "line": [],
    "question": { "about": null, "text": null },
    "generations": 6,
    "surnames": [
      { "name": "Ashby", "spellings": ["Ashbee", "Asby"] },
      { "name": "Hale", "spellings": ["Haile"] }
    ],
    "region": null,
    "society": null
  },
  "webResources": [
    { "name": "FamilySearch", "url": "https://www.familysearch.org/", "group": "account", "available": true },
    { "name": "Internet Archive", "url": "https://archive.org/", "group": "free", "available": true },
    { "name": "National Archives Catalog", "url": "https://catalog.archives.gov/", "group": "unconfirmed", "available": false },
    { "name": "Find a Grave", "url": "https://www.findagrave.com/", "group": "blocked", "available": false }
  ],
  "sourceNotes": [
    "The Ashby wills of 1700-1800 are printed in full in The Ashby Family, vol. 1 (archive.org: ashbyfamily01)"
  ]
}
```

The example shows four of the page's sites; a saved file lists every site on the page, then every site the user added.

A **person** is `null` or `{ "name", "born", "died" }`: `name` is a required string, the person's names in the order first, middle, last, a woman under her birth surname; `born` and `died` are each a date or `null`.

A **date** is one of these forms, always spelled exactly so: `YEAR`, `MON YEAR` or `DAY MON YEAR` (for example `1861`, `Mar 1861`, `12 Mar 1861`); one of those after `about `, `before ` or `after `; or `between DATE and DATE` with the earlier date first. `YEAR` is three or four digits, `MON` is the first three letters of the English month name with a capital first letter, and `DAY` has no leading zero.

| Field | Type | Rule |
|---|---|---|
| `slooth` | number | Always `1`, the version of this format. |
| `project` | string | Required, not empty. The page fills an empty name from the research, such as "Question about Thomas Byrne". |
| `masterGedcom` | string | Required. Full path of `master.ged` in the project folder, set by setup (the user cannot edit it). |
| `website` | string or `null` | The host name of the website where the user publishes this tree (for example `ashbyfamily.org`), or `null`. Slooth never cites it as evidence, because it shows the user's own conclusions, not the records behind them. |
| `researchTargets` | object | Always has every key below, whatever the purpose, so that the user can switch the purpose and switch back and find every setting as left. `purpose` decides which keys Slooth uses; it ignores the others and does not check them, so they may be empty or incomplete (`null`, `[]`, or a person or question with `null` parts). |
| `researchTargets.purpose` | string | The kind of research, which decides who Slooth looks for and what counts as done. One of the purposes in the next table. |
| `researchTargets.importGedcom` | object or `null` | A GEDCOM file, or a GEDZIP archive of a GEDCOM file with its media, merged into `master.ged` one time, for any purpose. `null` when there is none. Afterwards Slooth works only in `master.ged` and does not pick up later changes to this file. Slooth reads this file and never writes to it, or beside it; a file outside the project folder is first copied into `imports/`, because GedFire reads only inside the project folder. People already in the tree are matched, the tree keeps its own value where the two differ, media is copied into `media/` (for a `.ged` file from outside the project folder, only the media in a GEDZIP archive reach the tree), and `import-report.json` lists what was matched, left out or in conflict. |
| `researchTargets.importGedcom.path` | string | Required. Full path of the file, ending in `.ged`, `.gdz` or `.gedzip`. |
| `researchTargets.importGedcom.status` | string | `pending` until the import is done, then `imported`. Only the import sets `imported`. Never import a file whose status is `imported` again. |
| `researchTargets.importGedcom.importedOn` | string or `null` | The date of the import as `YYYY-MM-DD` when `status` is `imported`; otherwise `null`. |
| `researchTargets.startingPoint` | object | Has the seven keys `person`, `father`, `fathersFather`, `fathersMother`, `mother`, `mothersFather`, `mothersMother`, each a person. For a surname study only `person` is used: the first person in the tree, needed when there is no tree and no file to import. |
| `researchTargets.ancestor` | person | The ancestor whose descendants are traced, or the ancestor a lineage proof reaches. |
| `researchTargets.spouse` | person | The ancestor's spouse, when descendants of one couple are traced. |
| `researchTargets.applicant` | person | The living person a lineage proof starts from. |
| `researchTargets.line` | array | A lineage proof: every person between the applicant and the ancestor as the user states them, each a person (never `null`), in order from the applicant's parent to the ancestor's child. At least one person for `lineage`. |
| `researchTargets.question` | object | `{ "about": person, "text": string or null }`: the person the question is about and the question as the user wrote it. Both are required for `question`. |
| `researchTargets.generations` | number or `null` | Whole number from 1 to 30: how many generations back (ancestors) or forward (descendants) to research. `null` for no limit. |
| `researchTargets.surnames` | array | Each `name` is required; `spellings` is an array of other spellings, which may be empty. For `ancestors` and `descendants` it is a surname restriction: Slooth researches only people born with these surnames, and their spouses, and an empty array follows every line. For `surnameStudy` it lists the surnames studied. |
| `researchTargets.region` | string or `null` | A surname study: where the study looks for bearers, as the user wrote it (for example `North America`). Slooth also researches where each immigrant into the region came from. `null` for bearers anywhere. |
| `researchTargets.society` | string or `null` | A lineage proof: the lineage society the proof is for, as the user wrote it (for example `Sons of the American Revolution`). Required for `lineage`. |
| `webResources` | array | Every web site on the setup page, in page order, then every site the user added, each `{ "name", "url", "group", "available" }`. `name` is not empty and `url` is a full `http` or `https` address. `group` is `account` (needs the user's own account), `free` (works with Slooth without an account), `unconfirmed` (still being tested), `blocked` (refuses automated searching, or asks AI agents to stay away) or `added` (a site the user added with **Add a website**; if it needs a login, the user signs in to it in Claude's browser). `available` is `true` for every `free` and `added` site and for an `account` site the user has an account for and signs in to in Claude's browser; it is `false` for every other site. Search only the sites with `available` `true`. |
| `sourceNotes` | array | The user's notes on where the study's records are, one string to a note, each not empty: a book that prints the family's wills, the page of an index where the study's surname begins. `[]` when there are none. Slooth gives them to each search as leads to records, never as evidence. |

Each purpose uses these fields and no others:

| `purpose` | Research | Required | Optional |
|---|---|---|---|
| `ancestors` | Work back from one person through all their lines. | `startingPoint` with `person` | the other six relatives, `generations`, `surnames` |
| `descendants` | Work forward from an ancestor or couple. | `ancestor` | `spouse`, `generations`, `surnames` |
| `surnameStudy` | Everyone who bore the surnames, related or not, and their spouses (a one-name study). | `surnames`, at least one | `region`, `startingPoint` with `person` |
| `lineage` | Check each generation of a stated line from the applicant to the ancestor, for a lineage society. | `applicant`, `line` with at least one person, `ancestor`, `society` | none |
| `question` | Answer one question about one person. | `question` | none |

Refuse a file that breaks a rule: name the rule and run setup again. Never guess a missing or malformed value.
