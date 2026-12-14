---
name: evidence-grading
description: Analyze genealogical evidence using the profession's standard framework (Evidence Explained, BCG Genealogy Standards, the Genealogical Proof Standard) — classify sources as original/image copy/derivative/authored, information as primary/secondary/undetermined, and evidence as direct/indirect/negative; map the analysis to GEDCOM QUAY values; decide what a piece of evidence may support; and resolve conflicting records. Use whenever weighing whether a source is good enough, comparing conflicting records, deciding if evidence justifies adding a new person versus enriching an existing one, or whenever obituaries, gravestones, census lines, transcriptions, published genealogies, or online family trees are being evaluated as proof.
---

# Genealogical Evidence Analysis

Grade as a board-certified genealogist would: analyze evidence and cite sources as Elizabeth Shown Mills sets out in _Evidence Explained_, 4th ed. (Baltimore: Genealogical Publishing Company, 2024), and judge proof by the Genealogical Proof Standard. Follow them in any case this skill does not address.

- Grade honestly: an over-graded QUAY is the most commonly denied proposal defect and costs a review round, while a correct QUAY 1 passes.
- Treat source, information, and evidence as three separate classifications, not one quality ladder.
- Classify all three per assertion, not per document. A death certificate's death assertion is primary; its birth assertion, which the informant did not see, is secondary.
- For a source these rules don't fit, classify it by the same three questions (who made it, how did the informant know, what does it say about this question) and state your reasoning in the citation's commentary. QUAY has no default grade: answer the three questions, then read the grade from the table. A source that is hard to classify gets the grade its answers earn, and QUAY 0 belongs only to an assertion that no named person made.
- Deduce an informant that the record does not name from the record and its context: its keeper, who signed it, who was present. Class the information by that person's knowledge and say in the commentary that the informant is inferred; use undetermined only when nothing shows who knew.
- Read entries that span years in one hand and one ink as written at one sitting: the record is probably a copy of an earlier one (derivative), made after a lapse of time. The information stays primary for events that its informant saw: a lapse of time weakens reliability, not the class.

## Known AI failure modes

Language models make these mistakes with genealogical evidence far more often than careful researchers do. Check your work against each one:

- Treating an index entry as the original record it indexes.
- Merging two people because they share a name, place and era.
- Reading a handwritten name, date or age with confidence the image does not support.
- Counting copied online trees or transcriptions as independent confirmation.
- Turning an age into an exact birth or death date.
- Dropping a source's qualifier ("probably", "about", "said to be") on the way into a summary or note.
- Calling a record free of bias without testing its dates against each other (a birth under nine months after a marriage) and asking who would gain by a different date.

## Grade only the record you opened

- A search result, hit list, or record-detail entry is a **derivative index** — even when it indexes an original — and a finding aid: open the record it points to when you can reach it. Class a document image that you viewed as an **image copy**, and use **original** only for the document itself. An indexed death certificate stays QUAY 2 until you open its image; never raise an unseen original to QUAY 3.
- Grade a memorial site (e.g. Find a Grave) by what you read: a stone photo you viewed is an **image copy**, and a transcription or index entry is **derivative**. A stone does not show who gave its facts, so its information is **undetermined**: death and burial are QUAY 2 from the photo and QUAY 1 otherwise, and every other stone fact is QUAY 1. A contributor's own biography or family links are a **user-contributed assertion** (QUAY 0, lead only, never a fact).
- Grade a copy of a published record that a memorial or tree page shows as any other copy of that record, when it names the publication and date: typed text is **derivative**, and a picture of the clipping is an **image copy**. The page that holds a copy does not lower its grade.
- Class each fact in such a copy by its informant, cite the page that you read, and name in the locator the publication and date that it credits. Text that the contributor changed or mixed with their own remarks stays user-contributed.
- A named person's own statement (an email, letter or interview) is an **original** source, not a lead, graded by what that person knew at first hand. Read [references/named-informant.md](references/named-informant.md) before you grade one.
- Independence requires a different informant, not only a different record. Multiple indexes of one record are one source, two records the same person could have informed do not corroborate each other, and two different websites are not corroboration on their own.

## QUAY mapping — set at composition time

| source × information | QUAY |
| --- | --- |
| original or image copy × primary | 3 |
| original or image copy × secondary/undetermined; derivative × primary (an index or transcript of a record whose informant knew the event) | 2 |
| derivative × secondary/undetermined; authored works | 1 |
| user-contributed assertion (cannot be attributed to a named person) | 0 — lead only, never a fact |

- **QUAY states the class of the source and the information, not the truth of the fact.** A derivative can be right where an original is wrong, so weigh the evidence itself when records disagree.
- **Set QUAY per fact from this table when you write the fact** (`draft.facts[].quay`, with the fact's own `information` when it differs from the source's).
- **An estimate does not take its record's QUAY.** Write a birth year worked out from a stated age as `CAL` at QUAY 1: the age is direct evidence but secondary information. Grade a date inferred from another event, as a marriage year from a first child's birth, at QUAY 1, and give the reasoning in commentary: it is indirect evidence.
- **Grade a birth that a record of another event states at QUAY 1**, from an image and from an index: a death, marriage, census, burial or obituary record. Its informant rarely knew the birth at first hand. It covers the birth date and place only; the parents' names and the record's other facts keep the table's grades.
- Store the verbatim extract, the precise locator, and the access date with every citation.

## What evidence may support

- **New person:** requires record-based evidence (original, image copy, or derivative of a record) for at least one vital fact. An authored or user-contributed claim alone never justifies adding a person.
- **Enrich a known person:** an authored work at QUAY 1 may enrich; keep looking for a record-based citation.
- **Classify evidence by the question asked.** It is direct when one statement answers the question, and indirect when statements answer it only together, in one record or in several: a man's ages in two censuses and his father's will can bound his birth. It is negative when the answer rests on a statement that is missing where the record would have made it, as a search that finds nothing where the record should exist. Evidence need not settle the question: statements that only bound the answer, while another explanation stays open, are still indirect evidence. Silence on a fact a record would never hold is no evidence, but its other statements still count.
- **Indirect and negative evidence:** use it only together with other evidence, and write the reasoning in the finding's argument or the citation's commentary, never in a note.
- **Death place from a burial:** use the burial place as the death place only when no record states where the person died and none places them elsewhere, and say in the citation's commentary that the record states only the burial. The reader then sees an estimate; a record that states the death replaces it.
- Capture and cite every load-bearing record as its own source — never leave it only in a prose note. A reader must be able to rebuild the conclusion from the cited sources alone (GPS component 2).

## Conflict resolution

- Weigh informant, closeness in time, independence, and motive, never QUAY, precision or the number of records that agree. Reject a value that a credible record rules out; a range is the honest answer when no credible record gives the day.
- Resolve to the better-supported value. When a reader could meet the other value in a cited record, explain the choice in the citation's commentary about the records, never about the tree or the research. Check both values describe the same event (a wide date gap may be two conflated events — say so in commentary, never silently swap).
- Send an unresolved conflict to a human reviewer. Never average or drop a value.

## GPS caveat

The five GPS components depend on one another, so a conclusion that fails one is not proved. A pipeline can approximate components 2–5; it cannot certify component 1 ("reasonably exhaustive research" is a human judgment). Present each conclusion as a qualified candidate, not a proven fact.
