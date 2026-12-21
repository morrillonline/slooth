# Choose the record by the gap

Read this when you plan a gap. A card names the gap; this page names the records that usually close it, richest first. "Rich" means one record names relatives, relationships, dates, and places together. Family-naming records (probate, pension files, deeds) beat person-naming records (indexes, gravestones).

- Find the card type, then work its list top-down **for the target's era and place**. A rung that closes the card is not the end: the record that closed it names relatives, neighbors and namesakes, and the next rung often adds a second source for the same fact. Keep digging while budget remains.
- Skip a rung whose record type cannot exist for the era or place ([locality-analysis.md](locality-analysis.md)). Skip a rung that a finding already held answers.
- Every other person a rich record names is a separate card (`slooth:scoring`). Capture the whole household, heir list, or declaration, then go and find those people: a will's daughter "Mary, wife of John Hunt" is a marriage to find; a deed's neighbor is a family to place; a same-name person in the volume is someone to meet and rule in or out.
- Work back from the nearest later record: a death, a probate, or an adult child's record is easier to find and supplies the date and place that later searches need.
- Member trees and hints are pointers to records, never rungs.

## By card type

**New-Parent** (the person has zero or one recorded parents)
1. The subject's own marriage record, where it names parents (civil records of the later 1800s on; some church records).
2. The subject's death record or certificate: informant and parents' names (1880s on in most states).
3. A parent's probate: a will or administration naming the subject as child or heir. Search the presumed parent's estate in the subject's place (county probate index, then the file's images).
4. A pension file: a soldier's declaration, or an heir's or widow's file, names parents and children with dates.
5. Deeds: heirs selling or dividing inherited land ("heirs of …"), quitclaims among siblings.
6. Birth or baptism record naming the parents (town books, church registers, published vital records).
7. Obituaries naming parents or survivors (1880s on).
8. Census households: context only before 1880 (no relationships); a lead, not proof of parentage.

**New-Spouse** (no recorded spouse family)
1. The marriage record: civil, church, town, marriage intentions or banns.
2. Children's birth, marriage, and death records that name the mother (her maiden name appears on later certificates).
3. A widow's pension application (date and place of marriage) or widow's probate (allowance, dower, refusal to administer).
4. Deeds: a wife's release of dower or a deed from her father names her.
5. Obituary of either spouse.
6. Census household (an adult woman of matching age): a lead.
- **Proven negative:** a record made at or after the death that states the person single or never married (a death record, an obituary, a probate that names only siblings as heirs). It closes the card: capture it, and write the fact `NMR` with `value` `"0"` on the person. A note records no answer, so the card would be dealt again. A census entry states only that year's status and is a lead.

**New-Child** (a spouse family with no children; the card names its family, and only a child of that family closes it)
1. The parent's probate: administration, distribution, guardianship of minors, widow's petition. It names children and heirs at law, including married daughters (county probate index plus volume walk).
2. A pension file: the soldier's own declaration, or a widow's or heir's file, lists children with birth dates; many include a family Bible page.
3. Census households 1850 on: the fastest way to find children living at home. Verify each against a second record.
4. Birth or baptism records found by child name, surname, and place (parent-name filters in index searches are unreliable: `sources/familysearch.md`).
5. An obituary of a parent (survived by) or of an adult child (parents named).
6. Deeds: gifts and conveyances to children, heirs' deeds.

**Enrich-Person** (a date, place, or name is inexact or unknown)
- **Death date or place:** death record or certificate; cemetery record; obituary; probate (the appointment of an administrator brackets the date); a widow's or heir's pension application (states the exact death date). **For a 20th-century death**, start with one index search by name and a padded birth-year range, and read the Find a Grave Index, Social Security Death Index, state death index, and census rows on page 1: they often close the gap in one or two searches. When the person is not found under the given surname, search the married or maiden surname with the same birth range.
- **Birth date or place:** birth or baptism record; a deposition or court record that states an age ("aged 57 or thereabouts" gives a birth year, a lead: state the subtraction); town register or state birth index; a pension declaration (age, and often "born at …"); a Bible entry; a Social Security application for the 20th century; a published genealogy or town history that gives the birth (a lead: cite what it cites).
- **A census household** (for a person known to be alive at a census year): one name search with a padded birth range (±2) and `q.residenceLikePlace` set to the state, scoped to that census's collection (`sources/familysearch.md`). When a married woman's married-surname search floods, search her maiden surname with the same range and state: the household often ranks first. When the target's own surname search is noisy, search the spouse's name to get the married surname and place, then search the target.
- **Marriage date or place:** the marriage record; a widow's pension application; a newspaper marriage notice.
- **Unknown name part:** the spouse's, children's, or heirs' records (a probate that names "Nancy", a child's death certificate that names the mother's maiden name). A placeholder has no search key: never search it.

## Read the original

For every record you rely on, open the image and read the entry yourself, by `slooth:document-reading`. Machine text finds the page; your reading, checked against it, is what you cite.

- A compiled genealogy, a town history, a typescript, an abstract and an index are guides to records, not records. Find the record each one rests on, read it, and capture that record. Capture the guide alone only when the record is lost or out of reach, and name the record as work left undone.
- Guides go wrong in known ways. A typescript misreads worn digits, and an abstract reads shillings as pounds. A compiled genealogy misdates a will by a year, and an index misreads a name past recognition.
- An index place can be another place than the event's: the license county for a marriage held elsewhere, the land office for land in another county, the burial town for a death.

## By era (what exists)

- **Before 1700:** town books, published vital records, probate, deeds, published genealogies and town histories (leads; cite what they cite).
- **1700–1849:** probate and deeds (the richest), town and church records, pension files for Revolutionary War soldiers and their families (applications mostly 1818–1850s), census heads of household only (1790–1840).
- **1850–1899:** census households (relationships from 1880), probate, pension files, early civil vitals, newspapers and obituaries.
- **1900 on:** civil vitals, death certificates, Social Security applications, obituaries, census (1950 is open).

## When to use each resource

Access mechanics are in [source-catalog.md](source-catalog.md) and its per-source files.

- **FamilySearch Catalog and image collections.** Use them for probate, wills, deeds, court, tax, and notarial records: find the county's index, then walk the images. Use them for heirs and children of a parent, and for a place where the census lists heads only. Skip them for a well-indexed event a census or vital index already answers.
- **National Archives Catalog pension and service files** ([nara-catalog.md](nara-catalog.md)). Use it when a man of military age in 1775–1783 (or in a later war) plausibly served, or when a widow or child could have applied. One file can name a whole family. Skip it when no service is plausible by age, place, or sex.
- **FamilySearch historical-record indexes** (census, vitals, death and burial indexes, draft cards). Use them first, before any image browsing, for any event an index can hold: census households, exact birth, marriage, and death dates, civil vitals, and town birth and marriage registers before 1850 too (a state "Birth Records, Early to 1900" index can hold a direct primary record for an 1810s birth). Run one name search with a padded year range. For pre-1850 family structure (heirs, children of a parent) probate and town books are richer, so lead with them, and still run the one index search.
- **Chronicling America and other newspaper archives.** Use them for obituaries, marriage notices, and probate notices through 1963. Skip them when the person had no local notice, or before the paper existed in that place.
- **Internet Archive published vital records and town histories.** Use them for New England and other published town records before civil registration, and for town-history leads. Skip them for a person outside the town or period covered; check the volume's own coverage line.
- **Registry of deeds portals.** Use them for residence, land descriptions, heirs' conveyances, and dower releases. Skip them for a person who owned no land.
- **Memorial indexes and cemetery transcriptions** (the Find a Grave Index, USGenWeb cemetery lists). Use them for death and burial dates and family-plot groupings. Treat user-entered relationships as leads. Skip them as a parent or spouse source.
- **Ancestry, AmericanAncestors (subscription).** Use them for images and indexes the free lanes lack (New England clerk-book images, wills and probate indexes). Skip them when the free lanes have the same record.
- **Published genealogies and member trees.** Use them only to find the records they cite.
