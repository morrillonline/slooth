---
name: research-report
description: Write a genealogical research report for the owner or client, in the profession's form (Board for Certification of Genealogists, Genealogy Standards, Standard 74, Reports) — the research objective, the earlier research it builds on, a summary of findings, an account of each source searched with what it showed and did not show, every search that found nothing, the conclusions at the strength the evidence supports, and recommendations for the next records. Use as the last step of each case or research question, or when asked to "write the research report", "report what was searched and found", "write up the research for the client", or "explain why there is no answer yet". It is the record of the work, never the compiled genealogy or a biography.
---

# Research Report

Work as a professional genealogist reporting to a client: say what you set out to learn, what you searched, what you found and did not find, how far each conclusion can be trusted, and what to search next.

- Write in language familiar to the client about the subjects of the research. Writing should be crisp and direct and tell a well written story. Say nothing of how the work was run: no budget, tools, turns, IDs, project files, lists, marks, changesets, reviews or saves. State what the research proved and what the family file holds, never what was done to the file.
- Tell the story of the research subject but do not tell the story of the research. What you drafted and denied is of no interest to the client, they only care about what is proven.
- List the searches that found nothing and the questions left open, each plainly, as a fact about the records: what was searched and what its silence shows, what is not yet known and what would answer it. Never tell how the research tried and failed to prove something.

The report is the record of the work. It is never the compiled genealogy: the family pages and the Register-style document come from the tree, and the report explains the research behind them. It is the one place where a search that found nothing is told.

## The standard

The report meets the profession's test of a research report: the Board for Certification of Genealogists' rubric, "Rubrics for Evaluating New Applications for BCG Certification, Part 2," Requirement 6, RR1–RR12 (rev. 1 July 2025, updated 19 October 2025),
<https://bcgcertification.org/images/files/BCG-New-Application-Rubrics-Pt2.pdf>, and the *Genealogy Standards* it names (2nd ed., rev., Nashville: Ancestry, 2021).

[standards.md](references/standards.md) gives each indicator and what it asks of a report. It is the one statement of the requirements: write to it, and review the finished report against it as an independent reviewer would.
Where anything else in this skill seems to contradict the standard, the standard wins: follow it, and record the conflict so the skill can be corrected.

## What to read

Take every fact from the files of the work, never from memory, because a fact with no file behind it cannot be checked.
That includes a record's setting (its jurisdiction, the law behind it, the place's history): take it from the findings, from a reference work the research cited, or from a Slooth skill's reference files, and leave out what none of them gives.
When your task gives a facts file gathered from the work's files, read it first, and open a file only where it leaves a question.

| Part                 | Read                                                                                                                                                                        |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The request          | The project's research purpose and its people in `project.json` (`researchTargets`), and the case's person; for one question, `question.text`                               |
| The objective        | The client's question, and the person each finding's `target` names                                                                                                         |
| The earlier research | The subject's record in the client's family file, with its sources (GedFire `get_record`), and the earlier findings and dead ends in the subject's folder under `findings/` |
| The sources searched | Each finding's `search`: a dead end's found nothing, and any other finding's found its record                                                                               |
| The records found    | Each finding in the folders of the subject and the relatives worked: its `source` (name, locator, classes), `extract`, facts, identity argument and `meta.notes`            |
| What was proved      | Each proposal's `## Adjudication` (approve, or deny with its reason), its changesets, whether each was applied, and the subject's new biography notes                       |
| What stays open      | Each lead in a finding's `meta.notes`, each `work:` note, and each denial's reason                                                                                          |

## Write the report

Read [what a report must show](references/standards.md) before you write. Read [the template](references/template.md) before you write.
Read [the citation forms](references/citations.md) before you write the first citation. Read [the figure rules](references/figures.md) before you choose a figure.
Make the figures before you write "Records found", from the images in `page-views/`, because a report without them hides its evidence.

Write one report per case or research question, with these sections in this order. The template gives the exact headings and form.

| Section | Contents |
| --- | --- |
| Title | The subject's name, then "Research Report". |
| **Introduction** | Client, preparer, date, request, subject, scope and problem, each as a labeled paragraph. |
| Introduction: Background | What was known before this research, with its source and who did the work. |
| Introduction: Summary of Findings | The answer first, in plain words: what is proved and what is still open. Then any biography the research added, word for word. |
| **Research and Findings** | The detail behind the answer. |
| Subject: Sources searched | A table of each source: the part examined, its coverage and the result, so that no one repeats the search. |
| Subject: Records found | Each record in date order: what it says, its citation and its worth. Put a figure under each record seen on an image, or say why none is shown ([figures.md](references/figures.md)), so the reader can check the reading. |
| Subject: Analysis | Where the records agree, and how each conflict is resolved. |
| Additional Findings | What the records show of other people, grouped by record, never by person. |
| Searches that found nothing | Each fact sought and not found: the searches made, and what their silence does and does not show. |
| **Conclusion** | The main points again, for the subject first and then the family. |
| Conclusion: Conclusions | Each conclusion at its strength: proved, probable, possible or not answered. |
| Conclusion: Open questions | Each question left open, and what would answer it. |
| Conclusion: Recommendations for future research | The next records to search, why each should exist and who holds it. |
| Conclusion: Method and ethics | The template's paragraph, copied word for word. |
| **Notes** | One note for each source, marked with a short key. Run the `number_notes` tool when the report is finished, so that you never number notes by hand. |

- The subject is the case's person, because the client asked about that person. The family's work goes in Additional Findings.
- Keep what a record says apart from what you conclude from it. Read and abstract each record by `slooth:document-reading`, and weigh it by `slooth:evidence-grading`.
- Give each conclusion the strength its evidence supports, the same in every part of the report, because the client acts on how far a conclusion can be trusted.
- Say each thing once, where the reader needs it, and point back to it after that, because repetition buries what is new.
- Cite each source once, in a note where the report first uses it, and after that point back to it in the text ("Record 3", "the 1845 history").
  A source is a book, a database, a record book or a file: give every page or entry the report uses from it in its one note. Say "no source" in the text; never write a note for the absence of one.
- Write in the voice of a historian: clear, narrative and honest about uncertainty, never florid, in correct grammar, spelling and punctuation. Call the owner's tree the client's family file.
- Last, read the finished report once for each indicator, RR1–RR12, and correct each failure before you link it, because no other reviewer reads a report.

## Never

- Never search the web, open a browser or call a web API, because the report reports research already done and does none of its own.
- Never end the Conclusion with anything but the template's "Method and ethics" paragraph, copied word for word: the owner approved it, and it never changes.
- Never report a denied conclusion as proved.
- Never invent a source, a search or a result; leave out what no file records, and say so when it matters.
- Never give a living person's private details, such as a birth date, an address or a health matter, unless that person is the client or has given permission (Code of Ethics).
- Never copy a dead end into a biography, a family page or a Register-style document.
- Never publish a figure until you have established whether copyright covers it ([figures.md](references/figures.md)): private research use is allowed, publication may not be.

## Where it goes

- Write every report as a folder in the `research-reports` folder of the project, beside `findings`, holding `report.md` and its figures.
- Name the folder for its subject as the client's family file gives the name and years: `<name>-<birth year>-<death year>-<NN>/`, such as `ezra-holt-1748-1823-01/`.
  Write a year the file does not hold as `unknown`. `NN` is the subject's next unused number, so a subject researched again gets a new folder and the old one stays.
