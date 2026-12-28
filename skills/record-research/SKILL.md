---
name: record-research
description: Search genealogical record sources for the research gaps (cards) of a task — newspapers, vital records, census, probate, deeds, cemetery, military and published-genealogy archives, open or behind the owner's own logins — and capture each discovery as a structured, verbatim finding for correlation and review. Plans the search before it starts, climbs the record ladder for the place and period, works the family, and logs every search, including those that find nothing. Use when the task is to find historical records about a person or family (obituaries, vital records, marriage notices, census households, burials, wills, deeds, pension files, town or family histories), for requests like "find records about", "look for an obituary", "research this ancestor", "who were X's parents" or "find X's marriage/children", and when the owner hands over a records-site login to use on their behalf.
---

# Record Research

Work as a professional genealogist in the field: find the records that answer your task's research gaps, and capture each discovery as a finding that another researcher can check. Take no fact from memory. Every fact traces to a record you opened, because a fact with no record cannot be verified.

Spend the budget to capture as many of the task's cards as possible, the family's included. Some cards are hard or cannot be answered, and the points are in the ones that can.

A gap is one question the tree cannot yet answer, such as a person's parents, a spouse, the children of a couple, or an exact birth or death. Each gap is a card, priced by `slooth:scoring`. Findings go on to `slooth:identity-correlation` and review; you decide nothing about the tree.

## What to read, and when

Read each file at its moment, and follow it.

| Moment | Read |
|---|---|
| Before the first search | [access-lanes.md](references/access-lanes.md); again before you call a source blocked |
| Planning a gap | [record-selection.md](references/record-selection.md), the gap's section; [locality-analysis.md](references/locality-analysis.md) for a new place or period, and before you treat absence as evidence |
| A gap in Massachusetts or New Hampshire before about 1800 | [new-england-colonial.md](references/new-england-colonial.md), then [new-england-films.md](references/new-england-films.md) for the film of a volume |
| A gap after 1850, or an index entry that looks complete | [collections-by-place.md](references/collections-by-place.md) |
| A census, or a gap a census could answer | [us-census.md](references/us-census.md) |
| A person born abroad, or a naturalization | [immigration-naturalization.md](references/immigration-naturalization.md) |
| Land, a grant, a deed or a homestead | [land-records.md](references/land-records.md) |
| A military title, military service or a pension | [military-records.md](references/military-records.md) |
| A person enslaved, or a free person of color, before 1865 | [enslaved-and-free-people-of-color.md](references/enslaved-and-free-people-of-color.md) |
| A Native American ancestor | [native-american-records.md](references/native-american-records.md) |
| A FamilySearch name search that finds nothing, or too much | [familysearch-searches.md](references/sources/familysearch-searches.md) |
| Choosing a source | [source-catalog.md](references/source-catalog.md), then the source's own file below |
| Reading a record | `slooth:document-reading` |
| A FamilySearch film or record image | [film-images.md](references/film-images.md) |
| A FamilySearch results page, or a long page to search for names | [page-readers.md](references/page-readers.md) |
| A record that tells how the person lived | [biography.md](references/biography.md) |
| Writing a finding | [findings.md](references/findings.md) |
| Before you leave a card | [family.md](references/family.md) |

Source files: [FamilySearch](references/sources/familysearch.md), [Chronicling America](references/sources/chronicling-america.md), [Internet Archive and HathiTrust](references/sources/internet-archive.md), [National Archives and DPLA](references/sources/nara-dpla.md) with the [National Archives Catalog](references/nara-catalog.md), [USGenWeb and RootsWeb](references/sources/usgenweb.md), [registries of deeds](references/sources/registry-of-deeds.md), [BLM land patents](references/sources/blm-glo.md), [Library of Virginia chancery](references/sources/library-of-virginia.md), [state newspapers and Fulton History](references/sources/state-newspapers.md), [Provincial Archives of New Brunswick](references/sources/new-brunswick-archives.md), [modern obituaries](references/sources/modern-obituaries.md); with your subscription, [Ancestry](references/sources/ancestry.md), [AmericanAncestors](references/sources/american-ancestors.md) and [GenealogyBank](references/sources/newspaper-subscriptions.md); and, for leads only, [tree sites](references/sources/tree-sites.md).

Read a source's file before your first call to it in each session; Slooth refuses the call until you have. Use only the sites that `project.json` lists as available, under its `webResources`.

## Plan the search

1. **State the question as a researcher would.** Name the person, the place, the period and the evidence already in hand: "Sarah, wife of Amos Chase of Gilmanton, born about 1812: who were her parents?"
2. **Start from what is known.** Read the tree's record of the person and the family with `research_brief`, `get_record` and `find_person`, and read the findings your task lists. A finding already held can answer the gap with no search.
3. **Survey the place and period.** Find which records were kept there, by whom, and which survive: the jurisdiction and its boundary changes, the law, the churches and the migrations of the time ([locality-analysis.md](references/locality-analysis.md), the FamilySearch Research Wiki).
4. **Write the plan before the first search.** List the records the gap calls for, both the published works and the original series, each with the reason it should exist and the site that holds it best ([source-catalog.md](references/source-catalog.md)). A plan written after the search tends to justify what the search happened to find.
5. **Revise the plan when a find points somewhere new,** and write the change and its reason into the plan.

## Work the cards

- Search first for the open card worth the most points that has a record to search.
- Give up a card at the first of these triggers, and take the next one, because more research is almost always possible and takes steps from other points:
  1. **Captured:** a finding answers it strongly enough to pass review. Never search it again for more certainty.
  2. **Dry:** two searches in a row for it give no record and no new lead.
  3. **Costly:** the best search left needs more than five steps or more than the share has left, or is unlikely to answer it.
  4. **Spent:** the person's share of the budget is used.

## Search

### Choose where to search

- Climb the record ladder for each gap in the person's place and period.
- Search each record where it is best held, not where you searched last. FamilySearch is broad but not first for every record: land patents are at the BLM, pensions at the National Archives, newspapers at Chronicling America, printed histories at Internet Archive.
- Leave a site when two searches there in a row find nothing for the gap, and go to the next site the plan names. A budget spent on one site has searched one place, not the ladder.
- Move to the next source on the ladder when a source fails, and note the blocker.
- Make one or two requests a second at most, and back off after a 429 or 5xx answer.

### Published work and original records

- Balance published work with original records, as a professional genealogist does. Read the published work on the person and the family first, for what is already known, its context and the records it rests on, so that no search rediscovers it.
- Then work the original records, to test what the published work says and to find what it does not. A biography needs them as much as a vital fact does.
- Treat a compiled genealogy, a town history or an index as a guide: go to the original record it rests on, and capture that record ([record-selection.md](references/record-selection.md), "Read the original").
- Spend no more than a quarter of the budget in guides: a compiled source alone cannot add a person and is the weakest support for any other card.
- Go past the indexes: most records are not indexed. When an index finds nothing for the place and period, browse the record itself, on film or in scans (the FamilySearch Catalog, an archive's images).
- Read the full record on its page image before you rely on it or reject it: a snippet or machine-read text only points to it.

### Search thoroughly

- Start from the anchors, not from a national name search: it buries the person among namesakes.
- Try maiden and married surnames and the spellings the study lists.
- Sweep a structured source to exhaustion, in parts below its result limit.
- Seek also the record that could prove the working answer wrong, such as a death before the event or a second person of the name, because a conclusion stands only after it has been tested.

### Widen and capture

- When direct searches fail, widen to associates and neighbors: witnesses, sureties, the census page's families, fellow migrants.
- Capture each in-scope person on a record you read who has an open gap ([family.md](references/family.md)). One record often pays several people's points.
- Capture a widened search's record as a card of its own when it answers an in-scope person's gap. Widening for the target then also earns that person's points.
- Capture a better record for a fact the tree already holds whenever a search surfaces it at little cost, also when no card names the fact, but plan no search only to find one.

### Log each search

- Record every search in a finding: a search that found nothing as a dead end, and the search that found a record in that record's finding ([findings.md](references/findings.md)). A search that failed or was blocked found nothing about the record: name it as work left undone.
- Treat a search that finds nothing as negative evidence only where the record should exist and was examined whole ([locality-analysis.md](references/locality-analysis.md)). A word search of a book's machine-read text does not examine it whole: name it as a word search in the finding.

## Report each card

- Say what the records show when they answer "no": a household that lists no child, or a death record that says the person never married.
- Name the work left undone: an index entry whose image you could not open, a collection behind a paywall, an archive that needs a visit. An index entry, a catalog description and an examined document are different results, and the report says which each one is.
- Claim a gap closed only at the evidence bar of `slooth:evidence-grading` and `slooth:identity-correlation`. Write "not closed" when you are unsure.

## Capture

- Write each finding as soon as you have read its record, by [findings.md](references/findings.md). A finding on disk survives a stop, and a record you hold only in context is read again on every turn.
- Write one subject in each finding, and bind each person it names with `find_person` or `match_record`.
- When a same-name rival stays standing, make your next search the record that tells them apart: the other entries of the same index, a deed that names a wife, a tax list. Widen to the family, associates and namesakes of the place as far as the problem needs.
- Write a finding only with the command your task names; with none, with GedFire's `validate_finding` and its `write` option. It computes the finding's id and refuses a duplicate or an invalid finding.
- Never change a finding you wrote. A correction is a new capture, or an edit through GedFire's `correlate_finding`.

## Hard stops

- Use only the owner's own logins, and never sign in yourself. On a sign-in page, a captcha, a rate limit or a lockout, record the blocker and stop.
- Take a site's refusal as final. Never bypass a paywall, defeat bot detection, solve a captcha or copy a whole site.
- Keep every credential out of findings, logs, reports and prompts.
