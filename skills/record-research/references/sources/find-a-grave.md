# Find a Grave (browser lane only)

- **Use** the unsigned browser lane. Never fetch Find a Grave by a script or a shell command: not a search, a memorial page or a photo file.
- **Respect** robots.txt, site terms, and the scripted search endpoint's 403 response.
- **Expect** an intermittent Cloudflare challenge in the browser (it blocked one run and not another on 2026-09-30). Stop on a challenge and never bypass it; use the FamilySearch Find a Grave Index ([familysearch.md](familysearch.md)) for the same names and dates.
- **Use** the Find a Grave Index in [familysearch.md](familysearch.md) (or Ancestry, with an account) for bulk work, and live memorials only for targeted stone-photo and inscription review.
- **Search** `/memorial/search` with `firstname`, `lastname`, and `deathyear`.
- **Adjust** years with `deathyearfilter=<±n>` or the equivalent birth-year fields.
- **Read** one `.memorial-item` per hit, including `sr-<memorialId>`, name, dates, and cemetery, with `get_page_text`.
- **Resolve** free-text locations to `city_<n>` or `state_<n>` through **See more … in:** links.
- **Open** `/memorial/<id>/<slug>` for vitals and the user-contributed Family Members block.
- **Cite** the stone photo and use memorial number as locator.
- **Grade** a stone photo you viewed `image copy` and the memorial's transcribed dates `derivative`, never `user-contributed`: death and burial QUAY 2 from the photo and QUAY 1 from the transcription, other stone facts QUAY 1 (`slooth:evidence-grading`).
- **Treat** user-entered relations and a contributor's own biography text as leads only: capture the block as its own finding, `user-contributed` at QUAY 0, with the block named in the locator.
- **Grade** a copied obituary or other record that names its publication and date as that copy, with the publication and date in the locator instead of the block (`slooth:evidence-grading`).
- **Search** married women under married surnames derived from their FAM records.
- **Use** an exact known spouse on the memorial as corroboration with the date match.
- **Read** result and cemetery sweeps with `read_page(filter:'all')`, never `filter:'interactive'`: it omits rendered memorial links.
