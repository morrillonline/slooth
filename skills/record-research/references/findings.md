# Writing a finding

Read this before you write a finding. A finding is GedFire's finding file: one record, its verbatim extract, the claims it supports and the people it names. Call `describe_schemas` on the `gedfire` server for `finding-file`, `finding` and `record`, and use only the fields they define.

## Where it goes

- Write each finding with the command your task names. With none, call GedFire's `validate_finding` with `write: {folder, site, recordKey, finding}`. It computes the id from the site and the record key, refuses a record already written there, and writes only a finding that it finds valid.
- With no folder named, write each finding to the folder of the person or family its `target.xref` names:
  `findings/<XREF>-<name>/` in the project, where XREF is the xref without its @ signs, such as `findings/I00123-ezra-holt/`.
  Use the folder named exactly `<XREF>` or beginning `<XREF>-` (the xref, then a hyphen, so that `I1-` is never `I10-`) when one exists; otherwise make it, with the name the tree gives.
- Find a person's earlier work in that folder: every record found and every search that found nothing. Grep it for a card, a verdict or a `work:` note, and read only the finding you need.
- GedFire refuses a record already written in the same folder only. Before you write, Grep `findings/` for the record key, and cite the finding that holds it instead of writing it again.
- Use the source's most stable identifier as `recordKey`, such as a FamilySearch ark (`1:1:M4KW-TM5`) or a memorial number, and never change its form once findings exist.
- Put the record's own date in `meta.sourceDate`, in GEDCOM form (`5 JUL 1897`), the site and record key in `meta.site` and `meta.recordKey`, and your capture reasoning and leads in `meta.notes`. GedFire never reads `meta`, and it is never published.
- Add the reading record of `slooth:document-reading` in `meta.transcription` when the text came from a machine transcript or from your own reading of an image.

## A search

- Write a search that found nothing as a dead end: `purpose: "dead-end"`, its `search` (the query as typed, the filters, the number of hits, the place and years covered, and every spelling searched),
  the results page's own words in `extract`, and the source with its `locator` and `accessed` date.
  GedFire computes its id from the search, but refuses a repeat only within one folder: before you write, Grep `findings/` for the query, and cite the dead end that holds it instead of writing it again.
- A search that returned results but none about the person is a dead end too: give the number of hits, and say in `extract` why none was the person.
- Give every other finding the `search` that found its record, as you ran it: the query (for a film or register read page by page, the part examined), the filters, the number of hits (at least 1), the place and years covered, and every spelling searched.

## The source and the extract

- Copy the whole entry into `extract` by `slooth:document-reading`. It must hold what identifies the person: a birth date or year, a residence, a named relative. A name, a place and a fitting date alone do not identify anyone.
- Put the collection's title in `source.name`, never a person's name, and in `source.locator` where in the work the record is, with its URL when it has one. Write the citation as the *Chicago Manual of Style* writes it.
- Put the right source's xref in `source.ref` when the tree holds more than one source of that title, so that GedFire does not cite the wrong one.
- Treat a record that the owner gives you as a source: keep a copy, find the published version for a citable URL, and say in `meta.notes` how you received it.

## Facts and grades

- Set `target.xref` to the gap's person, and `target.card` to the gap's card name.
- Write each fact that the entry states as its GEDCOM tag (`BIRT`, `DEAT`, `BURI`, `MARR`, `RESI`, `OCCU`, …) with a GEDCOM date and its place; a text fact uses `value`. A fact left only in the extract is not part of the life the tree tells.
- Write a birth from a stated age only as a `CAL` date, graded as a derivation, not at the record's grade.
- Write a death index's "last residence" as a `RESI`, never as the place of death.
- Put a family event (`MARR`, `DIV`, `ENGA`, …) on the couple's family, never on either spouse.
- Grade each fact on its own by `slooth:evidence-grading`, and give an `excerpt` whenever two facts of one finding carry different grades.
- Write a name part that the record leaves out as the word `Unknown`; never infer it.
- Grade a contributor's own text on a memorial page as a lead at QUAY 0: capture it as its own finding whose locator names that part of the page, write no biography from it, and search for a record.
- Capture a memorial page's copy of a published record that names its publication and date as its own finding, graded as that copy, with the memorial, the publication and the date in the locator.
- Write commentary on a fact only when the fact cannot be approved without it, by `slooth:family-history-writing`.

## People and relations

- List everyone the record names in `record.persons`, with `role` relative to the subject, the age or year the record gives, and the relationships it states in `record.relationships`.
- Bind each person to the tree with `find_person` or `match_record`. Put a single match's tree xref on their `record.persons` entry and on their facts; give anyone else a placeholder `@NewI_<given>_<surname>@` in `people`, with `name` ("Given /Surname/") and `sex`, one `unbound:` gap, and the same placeholder as `placeholder` on their `record.persons` entry.
- Set `deceased: true` on a person the record shows dead at its date (the subject of a probate, a gravestone or an obituary), with `deathYear` when the record states it.
- Set `minAge` on each party the record shows acting as an adult, when it states no age: 21 for a grantor, a testator or a juror, 14 for a witness, 16 for a bride. `match_record` then excludes a same-name rival who was a child at the record's date.
- Write a relation only when the record itself states it, graded with its own `quay`. A record that names no parents carries no parent relation.
- Record every named person in full, the living included; privacy is kept at publication.

```json
"persons": [ { "role": "subject", "name": "Moses Marlow", "sex": "M", "deceased": true },
             { "role": "witness", "name": "Ezra Marlow", "sex": "M", "minAge": 14 } ]
```
