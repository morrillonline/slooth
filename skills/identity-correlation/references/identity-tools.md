# Identity tools

Read this before your first `draft_correlation`, `match_record` or `find_person` call in a session. These are tools of the `gedfire` MCP server (`mcp__gedfire__find_person` in Claude Code).

## Before you call

- The GedFire server loads the tree once, at connection. After an apply in the same session, check `get_document_stats` before you trust a result about a new record.
- The study's surname variants define scope, not matching tolerance; `find_person` already tolerates nicknames, abbreviations and spelling drift.
- Use `date_calc` for exact-date arithmetic (`sub`/`add` for date ± age, `diff` for age at an event, `normalize` for a pre-1752 double date). It accepts only exact `D MON YYYY` dates; reason about years, months and ABT/EST/CAL dates by hand and mark the result approximate.
- Give every file path to a tool as an absolute path.

## `draft_correlation` — captured finding files

- Pass `findingPaths` (the findings to correlate, 3 to 5 at a time), `contextFindingPaths` (other open findings of the same research, compared for conflicting dates and for one new person under two names), `studySurnames` for a surname study, `surveyYears` (how close a same-name rival must be to the record's event to need an exclusion; 25 suits most work) and `outPath`.
- It writes one entry per finding, marked `"draft": true`, with coded to-dos. [correlation-edit.md](correlation-edit.md) says what each code asks of you.
- It binds a new person only when the finding links the placeholder to its record person (`record.persons[].placeholder`). An `unlinked-placeholder` to-do means you bind, keep or drop that person yourself.
- A finding that already has a verdict is skipped. Correlate it again only for a reason, and then pass `force` to `correlate_finding`.

## `match_record` — a record that names several related people

Use it for a census household, an obituary's survivors, a probate's heirs: one call, never one `find_person` per name.

- Pass `persons` (each name as the record spells it, with `role`, `sex`, `age` or `birthYear`, `birthPlace` where stated; `deceased` and `deathYear` for a person the record shows dead; `minAge` for a party acting as an adult), `relationships` by index only as the record states them, `event` (`{date, place, type}`; `date` is a bare year), `focus` (the person you are identifying), and `compact: true`. For a captured finding, pass `findingPath` instead.
- It returns per person: ranked `candidates`, each with `matchedKin`, `anchors` (`{class, text}`), `contradictions` (`{field, record, tree}`) and `givenName` (`same` or `near`); a closed `sameNameSurvey`, each row also with `kinOfMatch`, `yearsFromEvent` and `lifespan`; a `verdict` (`single`/`weak`/`candidates`/`none`); and `potentialNewPerson` with `possibleDuplicates`.
- Contradictions name the fact that rules a rival out: sex, birth year, death before the event, event year, birth place, spouse, parent, `recordPerson` (another person of this record is that tree person), `recordDeathYear`, `aliveAfter` (alive after the record's death), `minAge` (too young) and `estimatedBirth` (no birth date, and the family's dates place him in another era).
- A `single` verdict plus the correlation tests is the identification. A `weak` verdict rests on the name alone: bind it only with a cited anchor the record states, else keep the person new or unmatched.
- Exclude each close same-name rival in `exclusions` by a contradiction or by a fact about that rival; a score is not one.
- Quote the verdict as returned; never infer it from a score gap.

## `find_person` — a record about one person

- Pass `query` as the record spells the name.
- Pass every known fact as `hints`: `birth`/`death` `{year, place}`, `parents` `{father, mother}`, `spouse` `{name, marriage: {year, place}}`, `sex`. Use the tree's own spellings for kin (from `get_record`).
- `maxResults` is 1–20 (default 8).
- `single`: `confidentMatchXref` is the candidate; confirm it against the record's facts. An Unknown-surname match (`surnameUnknown`) needs another anchor.
- `candidates`: add any unused fact and call again; if nothing stands out, mark the finding unmatched and name the record that would settle it.
- Before marking a finding unmatched for a failed name search, `get_record` any candidate xref the finding already names; an exact shared fact can settle identity.
- Before adding a person, search the name you are about to add. Before adding a fact to an existing person, search that fact's own details too (the other party's name, the marriage date and place): another bearer may already hold it.
- Quote `totalMatches` and the runner-up; never claim from memory that no other bearer exists.

## The argument's identity record

- `identity`: one sentence with the call and its result: for `match_record`, the verdict, the confident xref and score, and the runner-up; for `find_person`, the query, `matchType`, `confidentMatchScore`, `totalMatches` and the runner-up. `draft_correlation` drafts this sentence; correct it when your own survey went further.
- `exclusions`: each excluded rival, as `{xref, name, contradiction}` copied from `match_record`, or `{xref, name, fact}` in your words. Never claim a survey you did not run.
