# The case folder

Read this when you open a case for the owner. A task from a research pipeline names its own files instead.

A case keeps no ledger and no plan file. The tree holds what is proved, the findings hold every record found and every search that found nothing, and the case folder holds only what changes the tree and the evidence that it may.

## Where the files go

| What | Where |
| --- | --- |
| Findings and dead ends | `findings/<XREF>-<name>/`, by `slooth:record-research`; every case shares them |
| Page images that a searcher reads | `page-views/`; Slooth saves them |
| Correlation drafts | `cases/<case>/correlation/` |
| The proposal and its changesets | `cases/<case>/proposal/`; a fix pass in `cases/<case>/proposal-fix-<N>/` |
| Apply reports | `cases/<case>/applied/` |
| The research report | `research-reports/<case>/`, by `slooth:research-report` |

- Name the case at intake as `slooth:research-report` names a report folder, `<name>-<birth>-<death>-<NN>`, and never rename it. Name the report folder when you write the report, as that skill says.
- Give a subject who is not in the tree the target `@NewI_<given>_<surname>@` in each finding, and file those findings in `findings/NewI_<given>_<surname>/`. A changeset that adds the person mints the tree xref.

## The cards

- Give each card one status when its work ends: `answered: F-…`, `given up, dry: F-…` with its dead ends, `given up, costly: <the record left>`, or `out of steps at <used>/<budget>`.
- Tell the owner each status, and name the cards and their points in the line that ends your last message.
- Add a card that the records open when you begin to work it, with its price.
- Put in the report's open questions each `work:` note that you or a review add after a finding is written, because GedFire does not change a finding's notes.