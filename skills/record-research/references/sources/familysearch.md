# FamilySearch — familysearch.org (free account) — the workhorse

## Access

- **Check the sign-in before the first search of a session.** Open `https://www.familysearch.org/en/` in the browser. A signed-in page shows the owner's name or initials at the top right; a signed-out one shows **Sign In**.
- **When it shows Sign In, search nothing:** ask the owner to sign in in the browser, wait, and check again. A subagent reports "FamilySearch sign-in needed" and stops. Never sign in yourself or read a password.
- **Use the signed-in browser** for search, record details, ark URLs, and attached images (`../access-lanes.md`). Stop and report a CAPTCHA or lockout.
- **Do not script** login: the React SPA uses an Incapsula challenge and has no server-rendered form. Do not pursue the developer API: the free tier is sandbox-only, and production data requires partner certification (verified 2026-10-15).

## What to research

- **Census:** indexed US federal census records from 1790 through 1950. Take every household member's name, relationship, age, sex, and birthplace from the ark detail text. Then open the image the record links and read the household's lines across the whole sheet ([../film-images.md](../film-images.md), "A record's own image"): the index leaves out the occupation, the property, the schooling and the neighbors, and it misreads names.
- **Vital indexes:** state and county BMD indexes, including NH births to 1900 and MA and ME series.
- **Find a Grave Index:** the legal bulk path to memorial names, dates, and places.
- **Catalog microfilm:** search by place and record type for E1 town-clerk, probate, and deed images. Go straight to Catalog place+keyword search for a pre-1850 birth/baptism in a state with no vital-registration collection (e.g. colonial/early-republic New York): the structured record-search UI has nothing to index there, and its parent-name facets return tens of thousands of unfiltered hits.
- **Never** use FamilySearch Full-Text Search, by script or by page. FamilySearch allows an account only a small number of full-text searches a day (owner's report, 2026-12-08), and nothing here counts them, so one search session can pass the limit; a refusal puts the owner's whole account at risk. Read probate, deed, and court records through the Catalog and the image viewer.
- **Research Wiki** county and place articles (`familysearch.org/wiki/en/<County>,_<State>_Genealogy`): FamilySearch's own place-authority source. Use it whenever a lead asks you to verify a place name against a county or gazetteer authority. It is already in scope; never reach outside it for Wikipedia or a Census lookup.

## Structured search

- **Construct** `q.*` URLs directly. Do not rely on the advanced-search side panel.
- **Start** every structured search name-only, then add at most one narrowing facet at a time.
- **Countertest** each facet before you trust it: note the hit count, remove the facet, re-run, compare. Do this before treating a 0-hit as a real negative or a small list as complete. Log a zero-hit query and retry broadly before concluding absence.
- **Pad** `q.birthLikeDate` and `q.deathLikeDate` windows by at least ±2 years.
- **Do not let** an uncited `ABT` estimate narrow the first query. Add it only after a broad name and padded-year query overflows.
- **Do not use** `q.birthLikePlace`, `q.deathLikePlace`, or unselected free-text place combobox values. Search by name and padded year, then inspect place in the results.
- **Use** `q.residenceLikePlace` as a state filter when census residence provides an anchor, and to disambiguate a top same-name hit (never trust rank alone). Countertest it — it can collapse a county name to one same-named township inside it.
- **Do not trust** the combined `q.fatherGivenName`/`q.motherGivenName` filters. They return 0 hits, even against records verified to carry both fields. Search by given name and surname alone. Read the Parents column by eye.
- **Verify** that each parent facet appears as an active filter chip; when it does not, load 100 results and search the page for the parent's name instead of paging.
- **Do not trust** a `q.spouseGivenName`/`q.spouseSurname`/`q.marriageLikeDate`+`q.marriageLikePlace` facet's result count, or a `q.deathLikeDate` facet's, without a countertest.
- **Scope a census search** with `f.collectionId`: 1910 = 1727033, 1920 = 1488411, 1930 = 1810731, Find a Grave Index = 2221801 (verified 2026-09-30; read the id from the page's own facet if a filter returns nothing).
- **Skip** the cross-collection Historical Record Search for a rare given name — it silently mishandles it: `q.givenName=<rare>&q.surname=<surname>` (no exact) can return hundreds of thousands of loose fuzzy matches on similar-sounding names with the target name itself nowhere visible; both fields `.exact=true` can return 0; surname-only-exact can collapse the given name to first-initial matching. Go straight to (a) a collection-scoped search inside a specific title opened via its own catalog page, or (b) Family Tree search, treating any tree hit as a lead only. Sanity-check every navigate on this endpoint with a manual results-count check — narrowing facets (marriage-date+place, spouse-surname) can intermittently redirect to a bare homepage or a generic error page instead of results, independent of the given-name issue.

## Reading results and pages

- **Let** a newly loaded results or record page settle for about 4 seconds before trusting `(0)` or a blank page. Re-read the same page once; that re-read is not a new step.
- **Batch** each page: put `navigate`, the 4-second wait, the reader call and `get_page_text` in one `browser_batch` call, and open several record arks from one results list in one batch. A batch costs one step for each page it opens.
- **Distinguish** short render lag from a longer transient search outage: treat a sudden zero-hit regression as an outage. Retry the target name after about 30 seconds, then use a fresh tab if needed. Test the target name itself: a different name does not rule out a name-scoped outage.
- **Do not paginate** by URL. The SPA silently ignores `page=<n>` and `count=<n>` params — the page content does not change, or results collapse to 0. Drive pagination through the on-page "Go to next Page" button (find + click), one browser step per page.
- **Open** a result by its ark link `href`, not by screen coordinates in the virtualized list.
- **Read** each page with the readers in [../page-readers.md](../page-readers.md), never with a script you write: `fs-results` for a results page, `get_page_text` for a record page, `page-find` for a name inside a long page. Copy the `1:1:…` ark from the page into `recordKey`; never write a synthetic key, because it breaks deduplication and later matching. Match each ark to its row by the text, not by order.
- **Confirm** every place on the record detail page, not the results snippet. Ignore surname/place renderer collisions in list view: the detail page is authoritative.
- **Read** a film, book or record image by [../film-images.md](../film-images.md).

## Following a person

- **Search** a multiply married woman by maiden and known married surnames on the open web. After resolving any record to her tree person, follow **Attached To** and **Similar Records** to find marriage, divorce, death, and burial records under later surnames.
- **Open** the live memorial when Find a Grave Index dates or places conflict with stronger identity evidence. Check spouse, parents, birthplace, and geocoding before rejecting the match.
- **Treat** incompatible record clusters on a tree profile as a suspected merge, and verify every **Attached in Tree to** claim against the underlying record.

## Keys and citation

- **Set** `recordKey` to the bare ark suffix, such as `1:1:XXXX-XXX`: strip `ark:/61903/` and the rest of the URL, because an un-normalized ark gives one record two dedup hashes. Set a film image's `recordKey` to film or DGS plus image number.
- **Cite** collection, entry, and ark URL. Cite image originals by clerk book or probate file plus film and image.
