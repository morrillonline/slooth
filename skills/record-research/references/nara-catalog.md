# National Archives Catalog — browser lane

Read this before your first call to the National Archives Catalog. Verified live on 2026-09-30 in the browser lane. The Catalog is public: no sign-in, no API key. Use the browser, never the keyed API.

Best for: Revolutionary War pension and bounty-land files (each holds sworn declarations that name the soldier's wife, children, birthplace, service, and migrations), other federal pension files, military service records, land entries, naturalizations. A pension file is often the only record that names an early family.

## Search

- Open one `navigate`: `https://catalog.archives.gov/search?q=<url-encoded terms>&typeOfMaterials=Textual%20Records&availableOnline=true`.
- `typeOfMaterials` must be an exact value (`Textual Records`); `text` is rejected with HTTP 422 `INVALID_FILTERS`.
- Put the series words and the surname in the query without quotation marks (for example `Revolutionary War Pension <surname>`). A query with two quoted phrases returns no results. Do not rely on an `f.ancestorNaIds` filter: it is accepted but does not narrow.
- Read a results page with `get_page_text` (~3,000 tokens per 20 hits). Each hit gives title, pensioner/applicant, state of service, NAID, series.
- A file-unit title names the soldier and the file id (`R. 7399`, `S. 22,412`, `W. 9210`: R rejected, S soldier's own pension, W widow's pension). A widow's or heir's file (`W.`) names the soldier's family.
- The hit count covers every surname-like match; add given name and state.

## Read a file unit

- Open `https://catalog.archives.gov/id/<NAID>`. The header states `N Images` and `X / N have Transcriptions`.
- Open one page: `https://catalog.archives.gov/id/<NAID>?objectPage=<n>&objectPanel=transcription`, then `get_page_text`. The text holds, for that page only:
  - the **Transcription**: a volunteer's full text, with `Updated by <user>`;
  - the **Extracted Text** line: `Names found on this page include: …`, a machine-made name list credited to the partner that supplied the image. It is a name index, not a transcript.
- One page costs one `navigate` and one read. Never read a whole file. Open page 1 for the jacket (soldier, file number, residence), then the first narrative page (usually page 3), then only pages whose needs are clear from the names line or the jacket.
- Jacket and index cards say what the pages hold; declarations, affidavits by neighbors, and widow's applications name the family.
- A page with no transcription has no text in the panel: log `no transcription` and read the whole page on the image, by `slooth:document-reading`. The header's `X / N have Transcriptions` count can be wrong: the panel may hold only the names line, so every page is an image read.
- A page can answer "The requested image could not be found": record that page as not read.

## Read a page image

For a file with no transcription the viewer is the expensive part. Use this sequence so that each page costs one navigate and one legible screenshot, not six to eight attempts:

- After the navigate, wait about 4 seconds for the viewer to load.
- In one script call, make the image fill the viewport: set `.digital-objects` to fixed position covering the window, hide `[class*=collapse-panel]`, then dispatch a `resize` event. Wait about 2 seconds.
- Take two screenshots and read the second, because the first often shows the previous state. A click on the viewer's zoom button also needs two further screenshots before it shows. Some click tools need a screenshot earlier in the same call chain.
- The default zoom is usually legible for a clerk's hand; zoom only for a word you cannot read.
- Choose pages before you open them. In a widow's file the usual order is: certificate or index card near page 3, bounty-land jackets next, then the widow's declaration, neighbors' affidavits, and the soldier's own declaration (often around page 12). The soldier's declaration gives his residence and terms of service; the widow's gives the marriage and his death.

## Grade and capture

- The volunteer transcription is a derivative of the image: its reading record's method is `nara-citizen-transcription`. The names line is `nara-extracted-ai` and a lead only. A page you read on the image yourself, with no transcription, is `agent-image-read` (`slooth:document-reading`).
- Read each page you cite on its image against the transcription, by `slooth:document-reading`, before you claim a card. Volunteers misread too; record the differences.
- `recordKey` = `<NAID>#<page>` (for example `196282339#3`). Cite: series, file id, NAID, image number, record group. Record Group and series come from the file-unit page header.
- Put `https://catalog.archives.gov/id/<NAID>?objectPage=<n>` in `draft.source.itemUrl`.
- List every family member a declaration names, including the declarant, in `record.persons`: a soldier's children appear as a household.
- Identity: a pension file proves a soldier served and who his family was. It does not merge people across states; survey same-name soldiers in the same town before you link to a tree person.
- Log each search with the source `nara-catalog`, the literal search terms, the filter `typeOfMaterials:Textual Records` and the total hits.

## Limits

- No bulk reading and no paging through thousands of hits: narrow the query instead.
- If a page shows a login wall, a challenge, or a captcha, stop and report.
- Do not use the keyed API, and do not call the Catalog's internal endpoints from the browser.
