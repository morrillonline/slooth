# NARA (archives.gov) / DPLA

- **Use** the browser lane on `catalog.archives.gov` (public, no sign-in). Follow `../nara-catalog.md` for search URLs, page-level transcription reading, grading, and `recordKey`.
- **Do not use** the keyed Catalog API v2 (the owner declined a key 2026-09-30). Without a key it returns the HTML shell with HTTP 200, not JSON.
- **Read** record-type guides at `archives.gov/research/genealogy`.
- **Search** AAD at `aad.archives.gov` for name-indexed electronic records such as WWII enlistments.
- **Research** military, pension, passenger, naturalization, and land-entry indexes and available images.
- **Set** NARA `recordKey` to `naId`, and AAD `recordKey` to series plus record id.
- **Cite** record group, series, item, and `naId` URL.
- **Treat** the Catalog as a finding aid, not a person-name index.
- **Start** Revolutionary War and other pension files in the Catalog: each page carries a volunteer transcription and a machine name list (see `../nara-catalog.md`).
- **Search** Ancestry, Fold3, or FamilySearch for partner-indexed genealogy series, and cite the NARA record group as the original source.
- **Retry** `www.archives.gov` over IPv4 if IPv6 resets.
- **Use** the browser lane for AAD. Its web UI returns 403 to scripted clients.
- **Use** DPLA (`dp.la`) only as a lead-generating aggregator. Its search and item pages load in the browser; an item from the National Archives links to its Catalog record ("View Full Item"), so read and cite the record there.
- **Call** the keyed `api.dp.la` API from a script: the scripted web UI returns HTTP 202 with an empty body, and a missing or bad key returns 403 `invalid_api_key`.
