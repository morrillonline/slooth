# Internet Archive (archive.org) — published VRs and town histories

- **Search** Internet Archive with this open endpoint:
  `GET https://archive.org/advancedsearch.php?q=title%3A(%22vital+records%22+<town>)&fl[]=identifier&fl[]=title&fl[]=year&output=json`.
- **Fetch** text with `GET https://archive.org/download/<id>/<id>_djvu.txt`.
- **Search** the full text of every open item, with no login: `curl -G https://archive.org/services/search/beta/page_production/ --data-urlencode service_backend=fts --data-urlencode "user_query=<words>"`.
- **Read** each full-text hit's `fields.identifier` and `highlight`. Also search the index form `"Surname, Given Middle"`.
- **Stop** at a lending item: its `_djvu.txt` answers 401. Cite the search excerpt only, and never borrow or bypass.
- **Open** a page image at `https://archive.org/download/<id>/page/leaf<N>_w900.jpg`, with `leafNum` from `<id>_page_numbers.json`.
- **Search** inside the item when that file holds no numbers: `https://<server>/fulltext/inside.php?item_id=<id>&doc=<id>&path=<dir>&q=<word>`, with server and dir from `/metadata/<id>`.
- **Read** on the page image every passage a finding quotes: the OCR text finds the page, but it misreads names, numbers and dates, and separates dates from names in printed journals and church records.
- **Use** town reports, with their tax lists, payrolls and lists of deaths, to place a person year by year. Voters' and taxpayers' directories, school yearbooks and alumni magazines do the same for the 19th and 20th centuries.
- **Do not count** two scans of one typescript compilation as two sources: they share one compiler. Typed gravestone compilations misread worn digits; check the stone.
- **Read** a local historical society's web page in full: its tags and headings can name the wrong man, a father for his son. Check for Jr. and Sr. in the text before you bind it.
- **Research** MA _Vital Records of \<town\> to 1850_, local histories, and published genealogies.
- **Download** each text once to the raw cache. Search it locally.
- **Set** `recordKey` to the IA identifier plus page or entry.
- **Cite** the work and page, plus the original record it transcribes.
- **Verify** an annual town report's actual vitals-year from its own "FOR THE YEAR ENDING ..." line, never from the catalog `year` field alone: a report catalogued under year N can cover the vitals year ending Dec 31 (N-1), and a digitized run can have an undocumented gap even when consecutive catalog years look continuous. Confirm coverage from the text itself before you spend steps on a volume that only looks right by its catalog year.
- **Search** HathiTrust as a companion corpus when IA lacks a volume.
- **GET** scripted catalog data from `https://catalog.hathitrust.org/api/volumes/brief/oclc/<n>.json`.
- **Use** the browser for `babel.hathitrust.org`: full-text search and Full view pages load there. A security check may show first; wait and read the page once more, and never bypass one that stays.
- **Treat** a check that stays as HathiTrust being closed for the session: search the same title in Internet Archive or Google Books instead.
- **List** a HathiTrust read as an owner fetch request (the exact volume, term, and what to extract) only when the browser cannot load it.
- **Prefer** an IA copy when page text is available there.
- **Set** HathiTrust `recordKey` to the record id (`htid`) plus page.
- **Record** page text as unobtained when only owner-fetched snippets exist.
- **Check** every edition and supplement for a public-domain Full view copy via the catalog API.
- **Cross-check** HathiTrust and Google Books hit counts before treating a hit list as complete.
