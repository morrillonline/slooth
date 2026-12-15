# Commentary examples

Read this before you write commentary.

## A conflict settled by commentary

A town birth register gives 12 March 1803. A death record gives age 69 in 1870, which implies 1801. Write the better-supported date, keep both citations, and say why on them:

```json
{ "op": "createOrUpdateVital", "record": "@I1@", "fact": "BIRT", "date": "12 MAR 1803", "place": "Salem, Massachusetts",
  "citations": [
    { "source": "@S1@", "page": "Town births, p. 14", "quay": 3, "commentary": "The clerk entered the birth within a month of the event, so this date outranks the age on the death record." },
    { "source": "@S2@", "page": "Deaths 1870, p. 3", "quay": 1, "commentary": "The death record gives his age as 69, which implies a birth in 1801." } ] }
```

## A comment that cites no source

Two published family histories give a birthplace that no record supports. Add the comment to the fact without citing either history as evidence:

```json
{ "op": "createOrUpdateCitation", "record": "@I1@", "fact": "BIRT",
  "citations": [ { "source": "@VOID@", "commentary": "Two published family histories give Salem as the birthplace; neither cites a record." } ] }
```
