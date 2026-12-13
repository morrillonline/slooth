# Notes and commentary

Read this before you write a note, a citation commentary, or a comment that cites no source.

## Where each thing goes

- **A note** prints in the body of the family page. It holds only the life story of the person or family, cited. Give it to `draft_changeset` as a note entry beside the findings, `{record, text, cites: [{finding, quay}]}`; each entry becomes one note with only its own cites, with `purpose: "biography"`.
- **Commentary** prints in the fact's footnote, after the source citation. It holds the discussion of that fact's evidence: records that disagree and which one you prefer, a date derived from an age, a variant name, an index with no image.
- Write commentary only when the reviewer cannot approve the fact without it, and write the least that lets the reviewer approve it: one paragraph, no line break, no xref, no finding id. A footnote tells the reader where the record is, not what it says.
- Write commentary in your own words and do not quote the record: the extract already holds its words. Quote only the one word or short phrase that is the point at issue, such as a variant spelling.
- A comment about a fact that cites no single source is a citation with source `@VOID@` and a `commentary`. It never counts as evidence. From a finding, write it as a fact with `commentaryOnly: true`.
- Never write a note about your reasoning, a gap, a lead, a data problem, or what the tree held. Tell the owner about a data problem. Your reasoning goes in the proof argument, which the reviewer reads.
- A conflict is settled in the tree by the fact's value and by commentary on its citations. It is never settled by a note.

## Example: a conflict settled by commentary

A town birth register gives 12 March 1803. A death record gives age 69 in 1870, which implies 1801. Write the better-supported date, keep both citations, and say why on them:

```json
{ "op": "createOrUpdateVital", "record": "@I1@", "fact": "BIRT", "date": "12 MAR 1803", "place": "Salem, Massachusetts",
  "citations": [
    { "source": "@S1@", "page": "Town births, p. 14", "quay": 3, "commentary": "The clerk entered the birth within a month of the event, so this date outranks the age on the death record." },
    { "source": "@S2@", "page": "Deaths 1870, p. 3", "quay": 1, "commentary": "The death record gives his age as 69, which implies a birth in 1801." } ] }
```

## Example: a comment that cites no source

Two published family histories give a birthplace that no record supports. Add the comment to the fact without citing either as evidence:

```json
{ "op": "createOrUpdateCitation", "record": "@I1@", "fact": "BIRT",
  "citations": [ { "source": "@VOID@", "commentary": "Two published family histories give Salem as the birthplace; neither cites a record." } ] }
```

## What a note may say

A note reads as a sentence a Register-style compiled genealogy would print about the life: occupation, residence, service, migration, property, offices. If a sentence only explains how sure you are or why you chose a value, it belongs in a footnote or in the proof argument.

Write a biography as one cohesive story told in date order. Put each paragraph's citations with that paragraph, never at the end of the whole biography: the page prints a note's footnotes at its end, so a paragraph whose records differ from its neighbours' is its own note. A note holds plain text and no markup.
