# The correlation edit

Read this before you finish a correlation edit. `draft_correlation` drafts it and `correlate_finding` applies it; both are GedFire tools, and `describe_schemas` `correlation` defines every key. `correlate_finding` refuses an unknown key, a malformed value or an entry still marked `"draft": true`, and then writes nothing.

## One entry per finding

```json
{ "id": "F-…", "draft": false, "verdict": "match",
  "argument": { "anchors": [{ "class": "A2", "text": "…" }], "identity": "…",
                "exclusions": [{ "xref": "@I…@", "name": "…", "contradiction": { "field": "birthYear", "record": "1851", "tree": "1867" } }],
                "cautions": "…", "difficulty": "medium" },
  "bind": { "@NewI_ann_vale@": "@I…@" }, "drop": ["@NewI_…@"],
  "relations": [{ "kind": "spouse", "person": "@I…@", "spouse": "@NewI_…@", "family": "@NewF_…@", "quay": 2 }],
  "settleGaps": ["undrafted: …"] }
```

- `verdict` is `match` or `unmatched`. An unmatched entry takes only `id`, `draft`, `todos` and `verdict`; nothing is drafted from it.
- Settle every to-do, then set `draft` to `false`. The to-dos are never written to the finding.

## The to-dos

| code | what to do |
| --- | --- |
| `confirm-binding` | Confirm the binding, or move it to another tree person, or remove it from `bind`. |
| `unlinked-placeholder` | The finding does not link this new person to a record person. Bind, keep or drop them yourself. |
| `unbound-placeholder` | Bind the person to a tree person, keep them with the relation that links them, or drop them. |
| `out-of-scope-parent` | The tool proposes to drop a parent outside the study's surnames. Keep them only when they are in scope. |
| `unexcluded-rival` | Nothing in the record contradicts this rival. Write `{xref, name, fact}`: his own date, place or family that the record rules out. |
| `no-anchor` | Write an anchor from another captured record (`{class, text, finding}`), or make the verdict `unmatched`. |
| `verdict-not-single` | Say why the target and not the leader, or change the target or the verdict. |
| `no-focus` | `match_record` ranks the target for no record person. Confirm the target, set `target`, or make the verdict `unmatched`. |
| `survey-leader` | Exclude the survey's leader in writing, or re-aim the finding at him. |
| `open-gap` | Settle the gap with `settleGaps`, or leave it open. |
| `tree-conflict`, `finding-conflict` | Settle it by the evidence: keep the better-supported value (`replaceHeld` when this finding's prevails) and say why in the fact's `commentary`. |
| `married-name` | The woman carries her husband's surname on this record. Do not record it as her birth surname unless the record says née. |
| `same-person` | Confirm that the declarations are one person, and the name; else remove the `rename` and `people` patch. |

## The argument (required for a match)

GedFire defines the argument (`describe_schemas` `argument`) and judges it. `draft_correlation` copies GedFire's own evidence into it. Your work is the to-dos, the decision, and any anchor from a record outside this one.

| field | content |
| --- | --- |
| `anchors` | Why this person. The draft copies the target candidate's anchors from `match_record`, unchanged. Write each anchor you add as `{class, text}`, with `finding` when another finding's record states it. |
| `identity` | How you resolved the identity: the tool call and its verdict, and the tests' conclusions. |
| `exclusions` | Why not each rival. The draft excludes each ranked rival that `match_record` contradicts, and each close same-name survey row it contradicts. For each `unexcluded-rival` to-do, write `{xref, name, fact}`. |
| `cautions` | The conflicts you weighed. Omit it when there are none. |
| `difficulty` | `low`, `medium` or `high`. |

## Draft edits

| field | use |
| --- | --- |
| `target` | Re-aim the finding at another tree person. The card stays. |
| `bind` | `{placeholder: xref}`: the new person or family is this tree record, everywhere in the draft. |
| `rename` | `{placeholder: placeholder}`: the new person is the one another finding already declares; use that finding's placeholder. |
| `drop` | `[placeholder]`: a person outside the study's scope, removed with their facts and relations. |
| `people` | `{placeholder: {name, sex}}`: correct a new person's name (`Given /Surname/`) or sex. A `@NewI_…@` key the draft lacks creates that person (name and sex both required): use it for an in-scope person the record names and the research left undrafted, then link them with `relations`. |
| `relations` | Add GedFire relations: the link that keeps a new person, a child's move (`from`), or a removal (`unlink-child`, `unlink-parent`, `unlink-spouse`, `delete-family`, `delete-person` or `merge`). Give the evidence for a removal in `argument`, never in a note. |
| `notDuplicateOf` | `{placeholder: [xref]}`: tree people you excluded as this new person. It goes on the relation that creates them. |
| `factEdits` | `{index: {replaceHeld, withdraw, citeOnly, replacedCitations, commentary}}` on `draft.facts` by its index as read. `null` removes a field. |
| `facts` | Add GedFire facts: a `NAME` correction (`value`, `allowSurnameChange` for a new surname), or a `withdraw` of a tree fact the record disproves. |
| `settleGaps` | The exact `draftGaps` entries you settled. |
| `openGaps` | What is still needed, when you leave a gap open rather than guess. |

## Rules

- A relationship placed from a memorial's family block (contributor-supplied) gets `quay` 1 and its own `excerpt`, even when the memorial's vital facts are QUAY 2.
- A `citeOnly` fact must match a fact the tree holds, by date and place. `correlate_finding` opens a gap when it differs; never set `citeOnly` on a date less specific than the tree's, because the draft already keeps the tree's date and adds the citation.
- A fact graded `quay` 0 is a lead: it can cite what the tree holds and nothing more. `correlate_finding` opens a gap when it states more; capture the record the lead copies, or trim the fact.
- GedFire refuses a match whose anchors are all A4 when the draft adds a link, a new person or a family fact. Make the verdict `unmatched` and name the record that would give an A1–A3 anchor.
- `correlate_finding` checks each finding as `validate_finding` does. An error refuses the edit; each warning is listed with its finding: resolve it or explain it. Each `check` it returns is a match whose `cautions` speak of a conflict while it writes no commentary: add the commentary, or say why none is needed.
- To settle disagreeing findings, correct the losing value, put the reasoning in `argument.cautions`, and cite both findings on the fact (`cites`, with a `commentary` that says why one value prevails). A cited finding may be aimed at another person; it adds only its record as a citation.
- Save as you go: apply each edit of 3 to 5 findings before you start the next. Only an applied verdict survives an interruption.
