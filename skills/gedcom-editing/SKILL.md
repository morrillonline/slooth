---
name: gedcom-editing
description: Create, validate, convert, package, or safely edit a GEDCOM file with GedFire. Use for adding or correcting people, relationships, facts, sources, citations, notes, or media; creating a GEDCOM; upgrading or downgrading its format; validating it; or packaging media. Draft changesets with GedFire, validate them, show them to the owner, then apply only approved items. Never read or hand-edit the master tree (master.ged) directly.
compatibility: Requires the GedFire CLI and its MCP server (gedfire mcp).
---

# GEDCOM Editing With GedFire

Work as a professional genealogist keeping a family-tree file to the standards of *Genealogy Standards* and *Evidence Explained*. Let GedFire handle the document and changeset format. Spend judgment on what the evidence supports.

## Tool prerequisite

Slooth setup connects the GedFire MCP server to the master tree, `master.ged` in the project folder (`gedfire mcp --input master.ged`). This skill names its tools by short name (`draft_changeset`); call them on the `gedfire` server (`mcp__gedfire__draft_changeset` in Claude Code).

- Read and change an existing document only through MCP, not by grepping, parsing or hand-editing a `.GED` (copies included). GedFire keeps thousands of cross-references intact; a hand edit can silently break one.
- `--read-only` blocks only `apply_changeset`. Drafting and reporting may still write output files. Omit it when this session needs apply authority.
- If the tools are missing, run `slooth:setup` again; if the CLI is missing, install it with `dotnet tool install --global GedFire`. If the connection fails, report the exact error and stop. Do not substitute a CLI edit loop or direct file access.

## Tools to reach for

Each tool describes its own parameters; this list says only which one to pick.

- `find_person`, `get_record`, `get_records`: find a person by name and facts, and read records.
- `match_record`: survey the tree's candidates for a record, with the anchors and contradictions for a finding's identity `argument`.
- `describe_schemas`: the finding, finding-file and changeset contracts.
- `validate_finding`: check a finding before you draft it.
- `draft_package`: present a drafted changeset with its evidence, for the owner's approval.
- `date_calc`: do age and date arithmetic, never by hand.
- `get_document_stats`: size up the tree.

## Draft, prove, approve, apply

1. **Inspect through tools.** Find and read the relevant records, and call `describe_changeset_ops` for the running version's schema. Take op shapes from it, not from memory or an old changeset; the schema changes between versions.
2. **Draft from findings.** Call `draft_changeset` with cited findings and an `outPath`. Supply placeholder references for new people and families, not guessed concrete xrefs. Let `draft_changeset` write every op; approval locks the drafted file, so a hand edit voids it.
3. **Prove the exact file.** Run `validate_changeset(changesetPath, items: "all")`, with `cardsPath` when supplied, then `check_plausibility`. Validation dry-runs selected items without changing the GEDCOM. Read the errors, warnings, and points preview.
4. **Keep the output small.** Pass a `reportPath` on draft, validate, and apply calls (GedFire 4.1.27+): the inline response is then a per-item digest and the full result lands in the report file. Set `verbose: true` only when debugging.
5. **Fix inputs, not outputs.** Correct findings and draft again with `overwrite: true`. Revalidate after every replacement. Resolve errors and explicitly justify or fix every warning. If the compiler lacks a required capability, report it; do not invent a workaround.
6. **Obtain approval.** Follow the project's review workflow. With none, show the owner each item's evidence and changes with `draft_package`, and wait for approval. A changed draft needs renewed approval.
7. **Apply only approved, unchanged items.** Call `apply_changeset` on the approved path and selection. On failure, repair the input, draft, validate, and seek approval again before retrying. A GedFire defect blocks only the affected item: report it and carry on with the rest.
8. **Verify and report.** Inspect the apply result (its report file, when `reportPath` was set) and run `validate_document`. GedFire verifies before writing and skips an all-no-op write. Tell the owner what changed and which references GedFire created.

GedFire owns schema, selectors, merged citations, source reuse, placeholder allocation, and change timestamps. Do not duplicate these mechanics in prose checklists or hand-written receipts.

## Evidence decisions the tools cannot make

- Cite each asserted fact with the source's exact words. Grade information about **that event** per `slooth:evidence-grading`; one record may support different facts at different grades.
- Keep the source's precision. Use an approximate date when the evidence is approximate; a derived estimate needs its own citation and grade.
- Resolve identity before creating or merging a person, with `match_record` or `find_person`; merge duplicates with the `mergePerson` op. Keep the reasoning and exclusion evidence in the proof argument, never in a note.
- Keep the losing citation when you correct a fact, and say why one value prevails in commentary on the citations (`references/notes-and-commentary.md`).
- Write a note only for a person's or family's life story, cited, as a `draft_changeset` note entry (`notes` or `notesPath`) beside the findings: a finding holds no notes. Read `references/notes-and-commentary.md` first.
- Put discussion of a fact's evidence in that fact's citation `commentary`, and only the least the reviewer needs to approve the fact.
- Never write a process note: a reasoning note, a verification reminder, a closed gap, a prior or replaced value, or what the tree held, kept or did not adopt. Tell the owner about a data problem you cannot settle.
- Write only what the citations document, with no added speech, feelings, motives or events. Keep each source's qualifier ("probably", "about"): a dropped qualifier becomes a false certainty. Use no internal IDs or workflow language.
- Use `Unknown` for an unknown name part, never a display-only underscore. Do not expand a name beyond the record without sourced disclosure.
- Keep photos and other media in `media/`, beside `master.ged`, as flat files with descriptive names (for example `AshbyJohn-1803-1887.jpg`). Add them only with a `createOrUpdateMedia` op from `draft_changeset`'s `media` or `mediaPath`, never by hand-editing an `OBJE` record. Mark a person's portrait with `portrait: true`.
- Match a specific existing repeatable event when correcting it; add a separate event when the source documents another occurrence. Let the live schema specify the selector.

## Other document operations

Use the CLI only for operations MCP does not expose. GedFire supports GEDZIP, the single archive that holds the tree with its media: pack one to share or back up the tree, and unpack one that arrives that way.

| Need | Command |
| --- | --- |
| Create a conformant file | `gedfire create` |
| Migrate legacy GEDCOM | `gedfire upgrade` |
| Make a legacy-format copy | `gedfire downgrade` |
| Package or unpack GEDZIP (tree plus its media) | `gedfire pack` / `gedfire unpack` |

Read GedFire's own documentation for current flags. Do not hand-author a GEDCOM skeleton.
