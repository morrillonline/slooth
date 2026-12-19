# Tree sites & directories — leads only, never evidence

A user-contributed tree, a directory or an article index has exactly one use: it points at records, and it is not a record itself. Research and cite the sources it cites (see `slooth:evidence-grading`).

- **Search** Cyndi's List (`cyndislist.com`) for missing regional or specialty resources.
- **Search** free PERSI at `genealogycenter.info/persi/` by surname and place.
- **Use** PERSI articles to identify records that full-text search misses.
- **Call** the open WikiTree API only with an `appId`:
  `GET https://api.wikitree.com/api.php?action=getPeople&keys=<Surname-N>&fields=Name,BirthDate,DeathDate,Father,Mother,Spouses&appId=<study>`.
- **Expect** `{"status":"Limit exceeded."}` when `appId` is missing.
- **Open** a WikiTree profile page in the browser: a direct fetch of `wikitree.com/wiki/<Id>` returns HTTP 202 with an empty body.
- **Mine** FamilySearch Family Tree attachments for records. Do not treat the collaborative tree as evidence.
- **Mine** Ancestry member trees and hints for records. Do not cite the trees as evidence.
