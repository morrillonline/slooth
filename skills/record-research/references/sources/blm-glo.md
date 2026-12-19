# BLM General Land Office Records — glorecords.blm.gov (free, no account)

Federal land patents and warrants for the public-land states, and some state volumes. Read [land-records.md](../land-records.md) for what a patent shows and where the case file is.

- **Search** in the browser at `https://glorecords.blm.gov/s/advanced-search?searchTerm=<encoded>`, where `<encoded>` is the URL-encoded text `/search?q=<terms>&page=1&pageSize=25`. The address form `#/search?q=` ignores the terms and returns every record.
- **Quote** the full name (`"Abraham Lincoln"`). An unquoted search matches any one word and returns hundreds of thousands of results. A quoted search still returns spelling variants (`MORRELL` for `MORRILL`) and other people's documents: read every name.
- **Narrow** by state in the same address: add `&geostatecodes=<two-letter code>` after the terms, such as `/search?q="John Morrill"&geostatecodes=IL&page=1&pageSize=25`.
- **Use** the **Filter by** panel for County, Land Office, Document Category, Patent Doc Type and the dates. Open its section, tick the boxes, then click **Update**.
- **Expect** the panel to list only the values in the current results, and County to open only after a state is set. It has no patentee name field.
- **Read** the results inside the page's embedded frame (`glo-entry-prod.blm.gov`). The frame does not work as a page by itself.
- **Read** the frame with a screenshot, or with a script run in the frame: the page text does not include it. Each result gives the names with their roles, the date (month-day-year), state, county, document number, document type, accession number and land description.
- **Open** View Details for each candidate. The Image tab shows the patent itself, and the Details and Related Documents tabs give the land description and other papers of the entry.
- **Set** `recordKey` to the accession number, such as `MW-0873-021`.
- **Cite** the patent as an image copy: patentee, document type, signature date, accession and document numbers, state and county; then Bureau of Land Management, General Land Office Records, the address and the date you saw it.
- **Find** the soldier in the warrant file, not the patent: a military warrant (`MW-`) patent names the holder, and the warrant file at the National Archives names the soldier.
- **Ask** the National Archives for the land entry case file (Record Group 49): the patent site holds only the final patent.
