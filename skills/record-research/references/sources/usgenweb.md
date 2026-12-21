# USGenWeb / RootsWeb

- **Find** the county site from the state site. State sites are at `usgenwebsites.org/<State>GenWeb/` (for example `MEGenWeb`, `nhgenweb`) and hold no transcriptions; each county site is its own host, linked from the state's county page.
- **Research** the county site's cemetery and town vital-record transcriptions. A state site's search box finds pages, not people: search the county site instead.
- **Expect** `usgwarchives.net` to fail at times: try it once, and on no answer go to the county site.
- **Set** `recordKey` to the page URL plus entry.
- **Cite** the transcription and original stone or clerk book. Name the transcriber.

## RootsWeb (browser lane only)

- **Use** the built-in browser: a direct request to `rootsweb.com` is refused. A security check on the home page can clear by itself in a few seconds; stop if it stays.
- **Search** the Obituary Daily Times, an index of published obituaries, mostly from 1995 on, at `https://obituaries.rootsweb.com/obits/searchObits?simplesearch=true&fullsearch=<given>+<surname>`, and read it with `get_page_text`.
- **Read** an entry as name (maiden name in parentheses); age; places of birth and death; publication; date of publication; submitter.
- **Give** both names: the search matches any word, lists entries that hold every word first, and shows 50 entries.
- **Search** a married woman under her married surname.
- **Treat** an entry as a pointer to the obituary, never as evidence: find the obituary in the publication it names.
- **Expect** no search of the hosted volunteer sites: their directory (`https://home.rootsweb.com/sites/siteDirectory`) is a list of links, and a link can lead off RootsWeb.
