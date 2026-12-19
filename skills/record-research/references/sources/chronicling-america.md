# Chronicling America — LOC newspapers, 1789–1963

- **Call** the open LOC API from the browser: open the API address in a tab, or fetch it from the page's own JavaScript. A direct fetch (`curl`) gets a Cloudflare 403. The classic `chroniclingamerica.loc.gov` API is retired and returns 404.
- **GET** `https://www.loc.gov/collections/chronicling-america/?q=<terms>&fo=json&c=20&sp=<n>`: `c` is results per page and `sp` the page number.
- **Read** hit count from `pagination.of`. `pagination.total` is the page count.
- **Filter** years with `&dates=<y1>/<y2>`.
- **Filter** states with `fa=location_state:<lowercase state>`. The `state=` parameter is ignored.
- **Search** unquoted terms. Quoted phrases are broken, and matching uses page-wide OR/relevance.
- **Screen** candidates against full page text, never only `description[0]`, which is a promising partial excerpt. Never reject a result from it alone.
- **Research** obituaries, marriage notices, and probate or administration notices.
- **Query** with given name, surname, place, and exclusion terms.
- **GET** full text from `https://www.loc.gov/resource/<lccn>/<YYYY-MM-DD>/ed-<e>/?sp=<seq>&fo=json`, then follow `resources[0].fulltext_file`.
- **Avoid** the legacy `…/seq-<n>/ocr.txt` path. It hits a Cloudflare challenge.
- **Set** `recordKey` by normalizing `results[].id` to `<lccn>/<YYYY-MM-DD>/ed-<e>/seq-<seq>`.
- **Cite** paper title, date, page, and URL.
- **Back off** on HTTP 429.
- **Retry** high-value OCR searches with drift spellings.
- **Check** state and era coverage before treating a zero-hit year as negative evidence.
