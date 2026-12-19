---
name: research-report
description: Write a genealogical research report for the owner or client, in the profession's form (Board for Certification of Genealogists, Genealogy Standards, Standard 74, Reports) — the research objective, the earlier research it builds on, a summary of findings, an account of each source searched with what it showed and did not show, every search that found nothing, the conclusions at the strength the evidence supports, and recommendations for the next records. Use as the last step of each case or research question, or when asked to "write the research report", "report what was searched and found", "write up the research for the client", or "explain why there is no answer yet". It is the record of the work, never the compiled genealogy or a biography.
---

# Research Report

Work as a professional genealogist reporting to a client: say what you set out to learn, what you searched, what you found and did not find, what you conclude, and what to search next.

The report is the record of the work, held to *Genealogy Standards* (Standard 74, Reports) and cited in *Evidence Explained* form.

## The standard

This skill incorporates every standard that the profession's test of a research report names, and no instruction here may contradict them. Where one does, the standard wins and the instruction is wrong: follow the standard, and record the conflict so the skill can be corrected.

- The test is the Board for Certification of Genealogists' rubric for a report: "Rubrics for Evaluating New Applications for BCG Certification, Part 2," Requirement 6, RR1–RR12 (rev. 1 July 2025, updated 19 October 2025),
  at <https://bcgcertification.org/images/files/BCG-New-Application-Rubrics-Pt2.pdf>.
- The standards are those of *Genealogy Standards*, 2nd ed., rev. (Nashville: Ancestry, 2021) that the rubric names:
  Standard 74, "Reports", for what a report contains; 1–8 and 22 for citations; 10 for the research question;
  23–27 for reading and reporting records; 35–50 for weighing and correlating evidence and resolving conflicts; 58–62 and 64–66 for proof and assembly;
  67–71 for format, structure and writing; and the Code of Ethics for privacy.
- Read [references/standards.md](references/standards.md) for each indicator, its standards and where this skill meets it; check a finished report against it.

The report is never the compiled genealogy. The family pages and the Register-style document come from the tree; the report explains the research behind them, and it is the one place where a search that found nothing is told.

## What to read

Write the report only from the files of the work, never from memory: a fact with no file behind it cannot be checked.
Read the work's own files: the findings in the folders of the subject and the relatives worked, under `findings/`, and the proposals and their changesets. When your task gives a facts file gathered from them, read it first, and open a file only where it leaves a question.

| Part | Read |
|---|---|
| The request | The project's research purpose and its people in `project.json` (`researchTargets`), and the case's person; for one question, `question.text` |
| The objective | The client's question, and the person each finding's `target` names |
| The earlier research | The subject's record in the client's family file, with its sources (GedFire `get_record`), and the earlier findings and dead ends in the subject's folder |
| The sources searched | Each finding's `search`: a dead end's found nothing, and any other finding's found its record. A word search of machine-read text stays one |
| The records found | Each finding in those folders: its `source` (name, locator, classes), `extract`, facts, identity argument and `meta.notes` |
| What was proved | Each proposal's `## Adjudication` (approve, or deny with its reason), its changesets, whether each was applied, and the subject's new biography notes |
| What stays open | Each lead in a finding's `meta.notes`, each `work:` note, and each denial's reason |

## Write the report

Read [the template](references/template.md) before you write, and write one report per case or research question.
Its subject is the case's person. Write its three parts: an Introduction (client, date, subject, scope, problem, background and summary of findings),
Research and Findings (the subject's records, then one "Additional Findings" subsection for other people, grouped by record, each cited once, and last "Searches that found nothing" for everyone worked), and a Conclusion (conclusions, open questions, recommendations).
Give each section the detail its work needs: never shorten a report to fit a length.

- State the request: the kind of research and the case's person, and for one question the owner's question word for word.
- State the objective as questions, each about one identity, relationship or event: the person, the place, the period and the relationship or fact sought. Say whether the request was met, and if not, why.
- Give the earlier research: what the client's family file recorded and what earlier searches had found, with their sources.
- Write as a professional report does: call the owner's tree the client's family file, never "the tree", and state each fact plainly with its source, never hedged by where a database holds it.
- Summarize the findings first, in plain words, so the reader learns the answer before the detail.
- Describe each source searched: its name, the search terms or the part examined, the years and place it covers, and what it showed. Write a source that showed nothing as fully as one that showed much.
- Say for each search that found nothing what it does and does not show: absence in an index is not absence of the event, and absence where the record should exist is evidence.
- Keep what a record says apart from what you say about it: quote or abstract the record by `slooth:document-reading`, then comment. Explain each old term, legal phrase and abbreviation the record uses.
- Read each record in its setting: the jurisdiction and its bounds on the record's date, the law behind the record, and the place's history. A boundary change or a legal form can explain an apparent move.
- Weigh each record: original, image copy, derivative or authored source; primary, secondary or undetermined information; direct, indirect or negative evidence; say why a weak record is used.
- Show where the records agree, and resolve each conflict with reasons. Calculate each age and interval exactly (GedFire's `date_calc`), never by estimate, and name any difference, however small; propose research for a conflict you cannot resolve (Standards 47–49).
- Cite every source the report relies on in *Evidence Explained* form: each record found, from the finding's source name and locator, with the finding's id after it in brackets so the record can be found again;
  each source searched that found nothing; and each source of the earlier research. Give the full citation the first time and a short form after, and credit earlier research to whoever did it.
  Read [the citation forms](references/citations.md) before you write the first citation, and write each from the finding's fields, never by copying its locator.
- State each conclusion at the strength the evidence supports: proved, probable, possible, or not answered.
  Take each strength from the evidence, never from a review: name the reviewer's verdict on each change to the tree as its own fact, and where a part of an approved change rests on weaker evidence, give that part its own strength and name the research that could raise it toward proof or overturn it.
- Name each denial and its reason, and what would answer it.
- End the report's Conclusion with recommendations: the next records to search, in the order most likely to answer, each with why it should exist. Include any record that could prove a conclusion wrong.
- Show each original record found for the subject whose image was saved as figures under it that show the whole entry; never an index, a compiled genealogy or a relative's record.
  Read [the figure rules](references/figures.md) before you choose them.

## Never

- End the Conclusion with the template's "Method and ethics" paragraph, word for word: the owner approved it, and it never changes.
- Never put a card, a point, a step count, a token count, a script or tool name or a tree record id (such as `@I12@`) in the report: its reader is the owner, not the developer of the tools.
- Never report a denied conclusion as proved, and say of each conclusion no reviewer has seen that it is unreviewed.
- Never invent a source, a search or a result; leave out what no file records, and say so when it matters.
- Never give a living person's private details, such as a birth date, an address or a health matter, unless that person is the client or has given permission (Code of Ethics).
- Never copy a dead end into a biography, a family page or a Register-style document.
- Never publish a figure until you have established whether copyright covers it ([figures.md](references/figures.md)): private research use is allowed, publication may not be.

## Where it goes

- Write every report as a folder in the `research-reports` folder of the project, beside `findings`, holding `report.md` and its figures.
- Name the folder for its subject as the client's family file gives the name and years: `<name>-<birth year>-<death year>-<NN>/`, such as `ezra-holt-1748-1823-01/`.
  Write a year the file does not hold as `unknown`. `NN` is the subject's next unused number, so a subject researched again gets a new folder and the old one stays.
- Write it in the voice of a historian: clear, narrative and honest about uncertainty, never florid.
- Write in correct grammar, spelling and punctuation.
- Read [the checks](references/checks.md) before you finish, and review the report against each one as an independent reviewer would.
