# Slooth

A family sleuth for Claude. Slooth brings the professional genealogist's
method to your research: it weighs evidence the way *Evidence Explained* and
the Genealogical Proof Standard do, and helps you decide which research gap
is worth chasing next.

## Install

In a terminal:

```
claude plugin marketplace add morrillonline/slooth
claude plugin install slooth@slooth
```

Or, inside a Claude Code session:

```
/plugin install slooth --marketplace morrillonline/slooth
```

## Try it

Paste a record and ask:

> Grade this obituary as evidence for John Smith's death date and his
> parents' names.

> I found a second wife in this census. Is she worth pursuing now?

## Skills

| Skill | What it does |
|---|---|
| `slooth:evidence-grading` | Classifies a source (original, image copy, derivative, authored), its information (primary, secondary, undetermined) and the evidence (direct, indirect, negative); maps the result to GEDCOM `QUAY`; resolves conflicting records. |
| `slooth:scoring` | Scores a research gap — a missing parent, spouse or child, an inexact date or place — or a cited biographical detail, so you can choose what to pursue. |

More skills — record searching, identity matching, proof arguments and
reviewed changes to your GEDCOM — will follow.

## Update

```
claude plugin update slooth@slooth
```

Or turn on auto-update for the `slooth` marketplace in `/plugin`.

## License

MIT — see [LICENSE](LICENSE).
