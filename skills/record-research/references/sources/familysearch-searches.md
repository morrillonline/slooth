# FamilySearch search shapes

Read this when a name-and-years search does not find a person, or finds too many. These shapes find records that a plain search misses. Use a shape only for the problem it names, and countertest it as [familysearch.md](familysearch.md) says.

## Openers

- Search the given name, the surname, padded birth years and `q.residenceLikePlace=<State>`. One search can list the person's censuses, state censuses, death index and Find a Grave Index rows together. Try it before a search in one collection.
- For an odd or rare given name, use a wildcard (`Fin*`, `Lou*`) with padded birth years and a town or state residence. Indexes drift given names: Edwin as Edward, Louise as Louis, a nickname as the given name.
- An index can misread a surname past recognition. When the surname finds nothing, search the given name, the place and the years, and read the rows.
- A child known from one census can live as an adult under a middle name. Search the middle name with the surname and padded birth years.

## Women

- A wife known by her maiden name: search her married surname, with a padded death window and a state residence. Her death index often appears only under the married surname.
- A daughter whose married surname alone is known: search `q.givenName`, `q.surname=<maiden name>` and `q.spouseSurname=<married name>`. The count is large, but the marriage ranks first.
- A wife with no dates, known by her maiden name: search the maiden name with `q.spouseSurname=<married name>`. The children's NUMIDENT rows appear, with exact births, and can show a child the tree does not hold.
- A woman indexed under an earlier married name: search her given name, that surname, padded birth years and the state. The spouse facets can find nothing for her.
- A widow whose later surname a record spells by ear: search her given name, the late husband's surname, and a marriage place and years. Her remarriage is indexed under the old surname.
- To find a maiden name, look at these records: the county marriage index's father-in-law field; the census household where the widow lives with her mother; a child's birth index that names the mother's maiden name; a child's death certificate.
- A married woman's two surnames: search Public Records under each. Alias lines join the maiden and married names, and the same exact birth day under both ties them. Public Records never state a marriage, so they stay a lead.

## Children and households

- Children who died young: search the surname, `q.motherGivenName`, padded birth years, the birth county and a death window. The mother facet works here; the father facets do not narrow.
- Children of a couple: `q.surname=<husband>` and `q.motherSurname=<wife's maiden name>` with birth years, where the index names the mother's maiden name. A second couple with the same two surnames can exist.
- A child of a short first marriage: the surname, birth years from the marriage on, the birth state and the mother's given name.
- The parent facets can narrow a search when you leave out the child's given name and set no residence facet. With a residence facet, they can find nothing. Countertest each time.
- The 1950 census indexes each child as a principal, with Parents and Siblings fields. The 1900 census alone gives the birth month, and its children-born count is negative evidence for a children gap.
- After a short marriage, the widower's later censuses and his remarriage answer a children gap. Do not credit a later wife's children to the first wife.
- A stepchild often sits in the mother's later household under the first husband's surname, with the stepfather as head.

## Deaths

- A man lost after childhood: search his name, padded birth years and a death window, with no residence. A death certificate far from home that names both parents can rank near the top.
- A death index can misspell the given name and be a year off in the birth. Search the given name, the surname, the death state and the death years.
- A married sister's death index entry often names the parents.
- A spouse's census status "widowed" bounds a death that no record shows.

## The family tree as a lead

- A record page's "Attached in Tree to" line names a tree person. Open `/tree/person/sources/<id>`, switch on Detail View, and list every record ark the tree attached. Open and verify each record. Do this early for a person with few hits.
- A tree person's Memories tab can hold newspaper clippings, such as a wedding notice, when no marriage is indexed.
- A parent's "Mentioned in the Record of <child>" ark leads to the child's own record, which names both parents.
- A tree can attach a neighbor of the same name. Test each attachment against the record's own facts.

## Collections and facets

- Never guess `f.collectionId`: a wrong id filters silently to another collection. Verified ids: census 1900 = 1325221, 1910 = 1727033, 1920 = 1488411, 1930 = 1810731, 1940 = 2000219; WWI draft cards = 1968530; Find a Grave Index = 2221801.
- More verified ids: General Index to Pension Files = 1919699; Veterans Administration Pension Payment Cards = 1832324; California Birth Index = 2001879; Ohio County Marriages = 1614804; Kansas 1885 state census = 1825188; GenealogyBank obituaries = 2333694.
- An exact place facet (`q.anyPlace=<State>&q.anyPlace.exact=on`, or `q.birthLikePlace=<county>` with `.exact=on`) can cut thousands of rows to a few.
- `q.fatherGivenName` and `q.motherGivenName` return millions unless each name part has `.exact=on`.
- One event can be indexed several times: a license and a minister's return days apart, or two town returns of one marriage. Capture each, and let the images decide.
