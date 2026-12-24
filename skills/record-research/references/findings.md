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
- Put the collection's title in `source.name`, never a person's name, and the work's author or compiler in `source.author`. Write the citation as the *Chicago Manual of Style* writes it.
- Put in `source.locator` only where in the source the record is, such as `668` or `1:565`, the record's web address in `source.itemUrl`, and its title or description in `source.itemTitle`. Never add them, or the source's author, title or publication facts, to the locator, because the locator prints in the footnote.
- Put a printed work's place, publisher and year in `source.publication`, as its title page gives them.
- Note in `meta.notes` what you learned of the record's setting (its jurisdiction on that date, the law behind it, the place's history) and the reference you learned it from, because the report may use only what the files give.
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

## A record already held

- Before the first search, Grep `findings/` for the person's xref, the spouse's xref and the key of each record you mean to open. Another task can hold the record, or have claimed the card, without the index showing it yet.
- To give another person or another fact a source from a record already held, write a new finding from that record with the person as `subject`. Use the held key with a suffix (`<key>#<given-name>`), and fetch nothing again.
- On FamilySearch, a record's `1:1:` ark is one key and its `3:1:` image is another: capture every person and fact you need from a record in its first finding.
- Write a finding for each record that your notes name before you finish, or leave the record out of the notes.

## Shapes GedFire refuses

Each of these costs a refused write and a retry. Write it right the first time.

- `record.persons` holds exactly one `role: "subject"`; "head" and "other" do not count. Give each person `age` or `birthYear`, never both, and never a `birth` or `birthDate` key.
- A placeholder `@NewI_…@` goes in `people` and as `placeholder` on the person, never as the person's `xref`.
- `extract` holds no line break. A fact's `excerpt` is one unbroken phrase of the extract.
- One quoted text carries one grade across facts, relations and cites: give each differently graded item its own `excerpt`.
- A birth from a death, census, marriage or gravestone record is QUAY 1, information secondary. A derivative with secondary information is QUAY 1 at most; a derivative with primary information is QUAY 2 at most.
- A text fact (`OCCU`, `RELI`, `PROP`, `DSCR`) with a `value` takes no place, and its date names a year, never a day.
- Never write `PROP` for the holdings that an inventory, deed or will lists; keep them in the extract for the biography, because a family page prints each `PROP` in its opening paragraph, ahead of the life.
- An event without its own tag is `EVEN` with a `value` and `substructures: [{"tag": "TYPE", "value": "<kind>"}]`, such as "Military service". Put no date or place on the value.
- `meta.sourceDate` is one date or one year, never a range such as `BET 1917 AND 1918`.
- `source.name` holds no person's name and no parentheses: put a volume or years in `source.locator`.
- `meta.transcription` always holds `disagreements`, an empty list when there are none. With `method: "agent-image-read"`, set `machineText: false`.
- Each year a note names must stand in full in a cited extract: "1713-37" does not hold 1737, and a year spelled in words does not count.
- A record whose `event.type` is death or burial needs a `DEAT` or `BURI` fact. For a citation-only capture of a marriage, give the event another type.
- A marriage with no date and no place is `MARR` with `value: "Y"`. A fact does not take a dual date such as 1737/38: keep it in the extract and the note.
- A finding needs at least one fact, relation or note. A biography note needs `cites`, also when it cites its own finding, and tells the life, never the record ("The census lists…").
