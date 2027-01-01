---
name: family-history-writing
description: Write what a family page prints, as a Register-style compiled genealogy prints it — a person's cited biography as notes, and the commentary in a fact's footnote that weighs its records. Use when writing or revising a biography, a life story, a family sketch or a biography note; when turning what records say about a life (occupation, residence, service, land, wills, immigration) into prose; when writing or fixing citation commentary, such as commentary on records that disagree; when checking whether a note or a commentary would print in a compiled genealogy; or when the owner asks to see a family as a Register-style genealogy prints it.
---

# Family History Writing

Write as a professional genealogist writes for a journal such as the *New England Historical and Genealogical Register*: a short life, told in order, in plain present-day prose, each statement resting on a cited record, in the style of the *Chicago Manual of Style*. A family page is a published compiled genealogy. A sentence that such a genealogy would not print does not go on it.

Read [references/biography.md](references/biography.md) before you write a biography, and [references/examples.md](references/examples.md) before you write commentary.

## Where each thing goes

- **A note** prints in the body of the page. It holds only the life story of the person or family, cited. Give it to GedFire's `draft_changeset` as a note entry beside the findings, `{record, text, cites: [{finding, quay}]}`. Each entry becomes one note with only its own cites. A finding holds no notes.
- **Commentary** prints in a fact's footnote, after the source citation. It holds the discussion of that fact's evidence: records that disagree and the value they support, a date derived from an age, a variant name, an index with no image.
- **A comment that cites no source** is a citation with source `@VOID@` and a commentary; from a finding, it is a fact with `commentaryOnly: true`. It is never evidence.
- **The proof argument** holds your reasoning: the identity, the exclusions and how sure you are. The reviewer reads it; the page never prints it.
- Settle a conflict in the tree with the fact's value and the commentary on its citations, never with a note.

## What a note may say

- Write only the life: occupation, residence, service, migration, property, offices, faith, family, the last years and estate, and their setting. For a root person of the study's surname whose parents are unproven, the question of his origin is part of his story ([references/biography.md](references/biography.md)).
- Make the person the subject of each sentence: `In 1850 he farmed at Epping`, never `The census lists him as a farmer`.
- State only what the cited extract plainly states, and keep each of its qualifiers (`about`, `said to`, `probably`). A dropped qualifier becomes a false certainty.
- Add no speech, feeling, motive or event that no record states.
- Never write a process note: the search, a step of reasoning, a reminder to verify, a gap, a lead, a data problem, or what the tree held, kept or replaced. Tell the owner about a data problem.
- Write no xref, finding id, grade, tool name or workflow word. Name people and records in words.
- Say each thing once on the page. Before you write, read every paragraph that the page prints for the person, and leave out or fold in what yours would repeat. A note that restates the person's notes is a duplicate.
- Count a note on the person's name as one of those paragraphs, because it prints with the biography. `get_record` lists it apart from `notes`, as an `inlineNote` under `nameCitations`. When it repeats yours, move its facts and citation into your paragraph, and remove it with a `deleteNote` operation with `fact: "NAME"`.
- Write plain text, with no markup.

## How notes make the biography

- Tell the life as one story, in date order, from paragraph to paragraph and from sentence to sentence.
- Make each paragraph one note, and cite on it every record that the paragraph rests on. The page prints a note's footnotes at its end, so the citations follow the story. Never pool them at the end of the biography, and never cut a paragraph into notes of one sentence.
- Place a note with `after: "<start of a note>"`, rewrite a held note with `replace: "<start of its text>"`, and remove one with `{record, match: "<start>", withdraw: "<reason>"}`.
- When a new paragraph tells of a time before a note that the page holds, withdraw the held note and write all the paragraphs again in date order. `after` cannot put a note first, and words that look back do not repair the order.
- Treat redundancy as a sign that two paragraphs must be merged: when two tell of the same event or matter, even if one adds detail or sources, make them one note with `replace`, because repeated paragraphs do not read as a well-written story.
- Keep the facts of each held paragraph that you rewrite, and cite them to the records that hold them. When no record you hold supports a held paragraph, leave the paragraph as it is and tell the owner.

## Commentary

- Write commentary only when the reviewer cannot approve the fact without it, and write the least that lets the fact pass: one paragraph, with no line break.
- Weigh only the records: what each one says, who gave the information and how near the event, and why one value is preferred (`slooth:evidence-grading`). Never prefer a value for its grade alone.
- Never speak of the tree, the drafting or the research: not what the tree held, what changed, how a record was found, or what a tool accepted.
- Write in your own words, and quote no record. Quote only the one word or short phrase that is the point at issue, such as a variant spelling.
- Name each record by what it is (`her death certificate of 1903`), never by a finding id, an xref or a grade.

## Check before you submit

- Read each sentence against the extract it cites: each statement must be plainly in it.
- Read the notes and commentary as the family page prints them, and test each sentence against each rule of this skill, one rule at a time. A reviewer denies a whole changeset for one sentence that breaks one rule.
- Ask of each sentence: would a Register-style compiled genealogy print it? If not, write it again or leave it out.

## Show a family's Register document

- When the owner asks to see a family's Register document, call `get_record` with the family's xref and `register: true`. It is the sketch the family page prints.
- Show the document in the built-in browser, never only as a path: open `registerWrittenTo` there as a `file:///` URL (`preview_start` with `url`). The owner reads it as the page prints it, with its footnotes.
- Give the path alone only when the session has no built-in browser, or when the owner asks for it.
