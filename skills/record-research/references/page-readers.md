# Page readers — compact reading of FamilySearch results and long pages

Read this before you read a FamilySearch results page, or search a long page for names. Two read-only readers turn a page into a short digest. Run one instead of writing a one-off script, and instead of reading a whole page when a digest holds what you need. A reader only reads the page open in the tab: it never clicks, pages, signs in or fetches.

## Choose the reader

| The page is | Run | You get |
| --- | --- | --- |
| FamilySearch record-search results (`…/search/record/results`) | `fs-results` | The hit count, the page number, then one line per record: its ark and its row text |
| Any page where you look for names, places or phrases: a long record, a transcript, a probate or newspaper page, a catalog page | `page-find` | A short window around each hit of each term |
| One FamilySearch record (`…/ark:/61903/1:1:…`), or a Find a Grave search or memorial | none | Use `get_page_text` |
| A record image (`3:1:`) | none | Use the viewer ([film-images.md](film-images.md)) |
| Any other page | none | Use `get_page_text` |

## Run a reader

1. **Paste** the reader's text from this skill's `assets` folder ([fs-results.min.js](../assets/fs-results.min.js) or [page-find.min.js](../assets/page-find.min.js)) in one `javascript_tool` call, in the same batch as `navigate` and the wait.
2. **Put the options** in a line before the text: `RD={rows:40,width:160};`.
3. **Read the digest** with `get_page_text` in the same batch. The reader writes an `<article>`, and `get_page_text` returns only that. A normal page in place of a digest means the reader failed: read the page with `get_page_text` and go on.
4. **Batch** the pages you already mean to open: `navigate`, the wait, the reader and `get_page_text` for each page, in one call.

## Options

`fs-results`, after `navigate` and a 4-second wait:

- `kinds`: the record kinds to list: `['1:1']` (index records, the default), `['1:1','3:1']` or `'all'`.
- `width`: the characters of row text kept for each hit (default 220).
- `rows`: the most hits listed (default 100).

It prints a header line (the total hits, the page number, the links on the page, the hits shown, and the links of other kinds left out), then one line per hit: `<ark> | <row text>`. Copy the `1:1` ark into `recordKey`. It never pages: use the page's own "Go to next Page" button.

`page-find`, on any loaded page:

- `find`: the terms, without regard to case. A space in a term matches any run of spaces, line breaks or punctuation, so `'Dunn Ottilie'` finds "Dunn,\nOttilie".
- `win`: the characters kept on each side of a hit (default 120).
- `max`: the most windows printed for each term (default 5). Overlapping windows are joined, and a term prints at most 40% of the page text.
- `scope`: a CSS selector of the text to search (default `main`, then the whole page).

It prints `PAGE <title> | <n> characters`, then for each term `[term] <n> hits` and its windows, with line breaks shown as ` / `.

## Read the output

- **Copy, do not paraphrase.** The digest keeps the page's own labels and values; quote the record from it.
- **Search `page-find` for a rare term,** such as a place, a given name with a surname, or a date. A surname on every line gives a few short windows and saves little.
- **A result row is not a record.** Open each candidate record page and read it with `get_page_text`; confirm places on the record page, not in the row.
- **A Find a Grave family list or contributor text is never proof:** capture it as a lead ([sources/find-a-grave.md](sources/find-a-grave.md)).

## Hard limits

- Never write a one-off script for a page these readers cover. When a reader misses a field you need, take the field from `get_page_text`, and note the page address and the missing field.
- Never use a reader to click, sign in, solve a challenge or fetch anything.
