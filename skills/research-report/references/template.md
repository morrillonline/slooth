# Research report template

Use this template exactly, one report per case, written to the report folder's `report.md`.
It has the three parts of a research report as Elizabeth Shown Mills describes them ("Ten-Minute Methodology: Documentation and the Research Report," BCG *SpringBoard*, 2016)
Those parts are an Introduction that gives the background and an executive summary, the body ("Research and Findings") that gives an item-by-item account of what was searched and found, and a Conclusion that restates the main points and suggests future research.
The Introduction holds the subject's research objective, earlier research and summary of findings as labeled paragraphs.
Everything the case found about other people goes in one "Additional Findings" subsection, grouped by the record it came from, never one section per person: the client asked about the subject.

```markdown
# <The subject's name> Research Report

## Introduction

**Client:** <the owner or client>

**Prepared by:** Slooth, an AI genealogy research assistant

**Date:** <the date of the report>

**Request:** <the kind of research the project does and the person this case is about, such as "a surname study; this case concerns Ezra Holt, born 1748". For a one-question project, give the owner's question word for word, in quotation marks.>

**Subject:** <the subject's full name, born <date> at <place>, and died <date> at <place>; leave out a fact not known>

**Scope:** <the relatives worked, and any limit on time, sources or access>

**Problem:** <The questions, each about one identity, relationship or event: the person, the place, the period, and the relationship or fact sought.>

**Background:** <What was known before this research, credited to whoever did the work:>

- <Each fact the client's family file recorded, with a keyed note for its source, or "no source" in the text.>

<What earlier searches had found, or that none is recorded. No figure goes in the Introduction.>

**Summary of Findings:** *[See Research and Findings for the source-cited explanation of this summary.]*

<The answer in plain words, at the strength the conclusions give it: what was found, whether the request was met (and if not, why), what is proved, and what is still open, for the subject and the relatives worked.>

<When the research added biography prose for the subject to the client's family file, give that prose here, after the answer,
word for word as the family file holds it, in date order, introduced by one sentence such as "The research added this account of his life to the family file:".>

## Research and Findings

### <The subject>

#### Sources searched

| Source | Search or part examined | Coverage | Result |
| --- | --- | --- | --- |
| <collection or work> | <terms, filters, or volume and pages; for a word search of machine-read text, "word search for <terms>", never page numbers that were not read> | <place, years> | <what it showed; or "nothing for this person"> |

#### Records found

<Each record found for the subject, in date order, each in its own section, including any the earlier research already held that a figure shows.>

##### Record <N>: <the record in a few words, such as "Will of Ezra Holt, 1823">

<What the record says, quoted or abstracted, with any old term or abbreviation explained, and a keyed note for its citation.>[^<key>]

<What it is worth, in plain words: who made it, when, and how close the maker was to the event; then how it bears on the question.>

![Figure <N>. <the record's full citation, with the film or image number>](figure-<N>.jpg)

<A figure under each record the research saw on an image; none for an index or a printed book (figures.md); where there is none, a line "No figure: <reason>".>

#### Analysis

<Where the records agree; each conflict, and how it is resolved and why, or the research that would resolve it. Cite a record already cited in short form.>

### Additional Findings

<What the records read for the subject also show of other people, given briefly because the client asked about the subject alone.
Group them by record, never by person: cite each record once (in short form if it is already cited above), state its weight once, then say what it shows for each person.
Use a table where one record or one kind of record serves many people, such as a will's bequests or a census.>

#### <One record, or one kind of record>: <the people it shows>

<The record's keyed note, then what it is worth, once; then for each person what it shows, the strength of each conclusion, and each conflict and how it was resolved.>

| Person | What the record shows |
| --- | --- |
| <name (dates)> | <the record's words, quoted or abstracted> |

### Searches that found nothing

<Each fact sought and not found, for the subject first and then each relative worked, such as "a record of his birth date and place".
For each, the searches made for it: the source, the search or the part examined, what it covers,
and what its silence does and does not show. Use a table where one kind of search served several people.>

- <The fact sought>: <each source and search, what it covers, and what its silence does and does not show>.

## Conclusion

### Conclusions

<The main points again, each at the strength the evidence supports (proved; probable; possible; or not answered): first the subject's, then, briefly, the family's from the Additional Findings.>

### Open questions

- <Each question left open, for the subject and the family, and what would answer it.>

### Recommendations for future research

1. <The next record to search, why it should exist, and where it is held: the subject's first, then the family's, in one list.>

### Method and ethics

<Copy this paragraph exactly; the owner approved it, and it never changes:>

This report was prepared by an AI research assistant working at the client's direction. Every statement of fact in it rests on a record cited here, which the assistant read; no fact was drawn from the assistant's memory, and no source, search or result was invented.
Before any change was made to the client's family file, a second, independent AI reviewer evaluated the evidence and reasoning for it against the Genealogical Proof Standard.
The work follows the Board for Certification of Genealogists' *Genealogy Standards* and Code of Ethics, and, like any researcher's, its conclusions stand or fall on the evidence cited for them.

## Notes

<One note for each source, marked in the text with a short key of your choosing, such as [^lancaster] or [^will-1732], and written once here as a line "[^key]: <its full *Evidence Explained* citation>", in any order. The `number_notes` tool turns the keys into numbers in the order of first use and this section into a numbered list.>

[^<key>]: <Full citation>.
```
