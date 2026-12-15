# Internet Archive (archive.org) — published VRs and town histories

- **Search** Internet Archive with this open endpoint:
  `GET https://archive.org/advancedsearch.php?q=title%3A(%22vital+records%22+<town>)&fl[]=identifier&fl[]=title&fl[]=year&output=json`.
- **Fetch** text with `GET https://archive.org/download/<id>/<id>_djvu.txt`.
- **Research** MA _Vital Records of \<town\> to 1850_, local histories, and published genealogies.
- **Download** each text once to the raw cache. Search it locally.
- **Set** `recordKey` to the IA identifier plus page or entry.
- **Cite** the work and page, plus the original record it transcribes.
- **Verify** an annual town report's actual vitals-year from its own "FOR THE YEAR ENDING ..." line, never from the catalog `year` field alone: a report catalogued under year N can cover the vitals year ending Dec 31 (N-1), and a digitized run can have an undocumented gap even when consecutive catalog years look continuous. Confirm coverage from the text itself before you spend steps on a volume that only looks right by its catalog year.
- **Search** HathiTrust as a companion corpus when IA lacks a volume.
- **GET** scripted catalog data from `https://catalog.hathitrust.org/api/volumes/brief/oclc/<n>.json`.
- **Use** the browser for `babel.hathitrust.org`: full-text search and Full view pages load there (verified 2026-11-25). A security check may show first; wait and read the page once more, and never bypass one that stays.
- **List** a HathiTrust read as an owner fetch request (the exact volume, term, and what to extract) only when the browser cannot load it.
- **Prefer** an IA copy when page text is available there.
- **Set** HathiTrust `recordKey` to the record id (`htid`) plus page.
- **Record** page text as unobtained when only owner-fetched snippets exist.
- **Check** every edition and supplement for a public-domain Full view copy via the catalog API.
- **Cross-check** HathiTrust and Google Books hit counts before treating a hit list as complete.
