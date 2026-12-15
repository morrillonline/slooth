# Modern obituaries (≈1990s–present) — web search → Legacy.com, obit portals, funeral homes

- **Search** the web with `"<given> <surname>" obituary <year> <place>`.
- **Use** results from Legacy.com, obituary portals, funeral homes, and state-library lookups.
- **Use** the browser lane for all Legacy.com search and reading. Scripted clients receive 403.
- **Try** an identifying user agent on other sites, then use the browser lane if refused.
- **Use** Chronicling America through 1963 and newspaper subscriptions such as GenealogyBank and Newspapers.com, when the owner has one, from 1963 to the present.
- **Use** free web search mainly from 1998 to the present. Coverage thins before then.
- **Query** one named decedent at a time.
- **Capture** parents, spouse, children, and siblings as correlation anchors.
- **Set** `recordKey` to the Legacy.com `pid` or `id`, or the obituary's canonical URL.
- **Cite** newspaper, date, and URL when one exists. Otherwise cite funeral home, date, and URL.
- **Grade** family-supplied birth and parentage information per `slooth:evidence-grading`.
- **Check** JSON-LD `articleBody` before parsing page markup.
- **Add** place and exclusion terms when surname-like place names pollute results.
