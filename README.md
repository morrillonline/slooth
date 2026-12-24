# Slooth

A family sleuth for Claude. Slooth brings the professional genealogist's
method to your research: it searches historical records, weighs each one the
way *Evidence Explained* and the Genealogical Proof Standard do, and adds to
your family tree only what the evidence supports and you approve.

## Standards

Slooth applies the rules of professional genealogy, no more and no less. It
weighs evidence by the rules Elizabeth Shown Mills sets out in her books,
above all *Evidence Explained*, and writes prose, family documentation and
citations in Register style and the *Chicago Manual of Style*.

## Prerequisites

Slooth needs Claude Code 2.1.286 or later (desktop app) or 2.1.287 or later
(terminal), and [GedFire](https://github.com/morrillonline/GedFire) 4.2.40 or
later on your `PATH`. GedFire is the program that reads and changes your
family-tree file; Slooth does all its work on the tree through it.

Install GedFire with one of these:

- **With the .NET 10 SDK:** `dotnet tool install --global GedFire`
- **Windows, without .NET** (PowerShell):
  `irm https://raw.githubusercontent.com/morrillonline/GedFire/main/install.ps1 | iex`
- **macOS or Linux, without .NET:**
  `curl -fsSL https://raw.githubusercontent.com/morrillonline/GedFire/main/install.sh | sh`

Then confirm the install with `gedfire --version`, and restart Claude Code. To
update GedFire later, run `dotnet tool update --global GedFire`, or run the
installer again.

## Install

Install Slooth in your genealogy
project folder only, not for all your projects: in a folder with no
`project.json`, Slooth starts its setup. In a terminal, in that folder:

```
claude plugin marketplace add morrillonline/slooth
claude plugin install slooth@slooth --scope project
```

## Try it

Start with setup:

> Set up Slooth for my family history project.

Then paste a record and ask:

> Grade this obituary as evidence for John Smith's death date and his
> parents' names.

> I found a second wife in this census. Is she worth pursuing now?

## Skills

| Skill | What it does |
|---|---|
| `slooth:setup` | Describes your project — name, a GEDCOM file or GEDZIP archive to import once into the master tree (read only, never changed), research targets (the kind of research — my ancestors, descendants, a surname study, a lineage proof or one question — with the people it starts from, an optional generations limit and surname restriction), and your FamilySearch account — on a Welcome to Slooth page in Claude's browser, and saves it to `project.json` at the root of the project folder. Then checks that [GedFire](https://github.com/morrillonline/GedFire) is installed, merges the file to import into the master tree `master.ged` that GedFire keeps, loads your research purpose and begins the research. It starts by itself in a folder that has no `project.json`; run it again whenever the project changes. |
| `slooth:research-purpose` | Loads the instructions for your project's kind of research — only that one kind — which set who is in scope and when the work is done. Each kind runs the same research loop around casework, with its own way of choosing targets and its own test of when the work is done. |
| `slooth:casework` | Works one research question or case from start to finish, as a research genealogist would: sets the goal and prices the gaps, plans the records, searches them, correlates and grades what is found, writes the proof, has it reviewed independently, gives you the answer, saves the change only when you say so, and writes the research report. |
| `slooth:record-research` | Searches record sources for one research gap — vital records, census, probate, deeds, newspapers, cemeteries, pension files and published genealogies, open or behind your own logins — as a professional plans and logs a search, and captures each discovery as a verbatim finding for correlation and review. |
| `slooth:document-reading` | Reads a record as a careful genealogist does: from the image, not the index; the whole entry, word for word; an uncertain word marked as uncertain; a machine transcript checked against the image; a translation kept beside its original. |
| `slooth:evidence-grading` | Classifies a source (original, image copy, derivative, authored), its information (primary, secondary, undetermined) and the evidence (direct, indirect, negative); maps the result to GEDCOM `QUAY`; resolves conflicting records. |
| `slooth:identity-correlation` | Decides whether a record is about a person in your tree, as a professional would: surveys every same-name candidate, anchors the match on relationships, excludes each rival in writing, and records the verdict on the finding through GedFire. |
| `slooth:family-history-writing` | Writes what your family page prints, as a Register-style compiled genealogy prints it: each person's life as cited biography notes, in date order and present-day prose, and the commentary in a fact's footnote that weighs records that disagree. |
| `slooth:proposal-authoring` | Packages correlated findings into a proposal for review: one changeset per person, each carrying its evidence, why this person and not another, and its difficulty, so a reviewer can rule without new research. |
| `slooth:proposal-review` | Reviews a proposed change to your tree as a senior genealogist peer-reviews a proof argument: checks each claim against its cited evidence, its grade and its identity call, spot-checks one citation against the live record, and approves or denies each changeset, naming the least work a denied changeset needs. |
| `slooth:research-report` | Writes your research report in the profession's form (BCG *Genealogy Standards*, Standard 74): the question, the earlier research, each source searched and what it showed, every search that found nothing, the conclusions at the strength the evidence supports, and the next records to search, with a figure of each original record found for the subject. |
| `slooth:scoring` | Scores a research gap — a missing parent, spouse or child, an inexact date or place — or a cited biographical detail, so you can choose what to pursue. |
| `slooth:gedcom-editing` | Creates, validates, converts and edits your family-tree file safely through GedFire: drafts each change as a changeset from cited findings, validates it, shows it to you, and applies only what you approve. Never edits the file by hand. |

## Agents

A case of research hands each large step to a subagent, so its pages and images stay out of the main conversation. Each takes its task as its prompt.

| Agent | What it does |
| --- | --- |
| `slooth:researcher` | Searches record sources for one task, and writes each record found as a finding and each search that found nothing as a dead end. |
| `slooth:correlator` | Correlates one family's findings and records an identity verdict for each. |
| `slooth:author` | Writes one proposal package: proof arguments, biography and changesets drafted through GedFire. |
| `slooth:adjudicator` | Reviews a proposal package independently, on a stronger model, before it can change the tree. |

Before a search reaches a record site, Slooth makes the agent read that site's instructions, and refuses the call until it has.

Slooth keeps a copy of every page image a searcher reads, in `page-views/`, so a reading can be checked later without opening the source again, and a research report can show it as a figure.

A searching subagent hands its work to a fresh one after 35 searches, or once its context reaches 300k tokens: every turn rereads the whole context, so a long search session grows dearer with each step.

Once a case has written its first finding, Slooth keeps it going: a turn that ends to ask whether to continue is sent back, until the question is answered, the budget is spent or the case waits on you for a sign-in, the save or a decision.

At the end of each session of an ancestor study, Slooth draws your pedigree chart from the tree in `research-reports/<starting person>-ancestors/pedigree.html` and opens it: a solid line for each parent link that rests on strong evidence, a dashed one for weaker evidence, and the people whose parents are not yet found marked as the frontier. Click the arrow on a person in the last column to see their own ancestors.

A descendant study works family by family, and judges a family complete by a record of the number of children, such as the 1900 or 1910 census count, recorded on the family in the tree. At the end of each session Slooth writes `research-reports/<ancestor>-descendants/descendants.md`, a descendants report in the Register system: each family numbered, each couple's life told, and each family's completeness stated with its record.

While a subagent works, a line above the message box shows its task, how long it has run and what it last did, so a long search does not look like a stall. It uses no tokens.

## How Slooth treats record sites

Slooth uses each site as a human researcher would: one search at a time, for one person, reading the records it finds. It never harvests, mirrors or scrapes a site.

Slooth stays away from every site that refuses Claude. This is what it does:

- **Sites that refuse Claude.** Before its first visit to a site, Slooth reads the site's `robots.txt`. Where the file shuts out `Claude-User`, the agent Claude uses when it reads a page for a person, Slooth does not use the site at all, in the browser or otherwise. Rules aimed only at the crawlers that gather pages for AI training or for search (`ClaudeBot`, `GPTBot` and the like) do not refuse a person's research, and Slooth does not read them as a refusal. The sites Slooth carries guidance for were checked by this rule; a site you add is checked on Slooth's first visit.
- **Direct requests.** Slooth fetches some open sites directly, outside the browser. Each request names itself as a research tool, never as a person's browser, and Slooth sends one or two a second at most. It makes a direct request only to a page that `robots.txt` allows for automated clients, and no more direct requests to a site that refuses one.
- **The browser.** Slooth reads every other page, and every site that needs your account, in Claude's built-in browser, a page at a time, as you would read it yourself. A `robots.txt` rule for crawlers in general, such as one that keeps search engines off record pages, does not keep Slooth from reading a page this way.
- **A refusal in the browser is final.** At a captcha, a security check, a paywall, a rate limit or a lockout, Slooth stops and tells you. It never solves a captcha, defeats bot detection or goes around a paywall.
- **Your accounts.** You sign in to each site yourself. Slooth never sees or types a password, and it searches only under your own sign-ins. When it knows of a site rule that could put your account at risk, it tells you, and then follows your direction.
- **Your responsibility.** Each site's terms of use apply to your account, and some restrict automated tools. Slooth does not check a site's terms for you. To keep Slooth away from a site that needs your account, leave it unticked on the setup page.

## What Slooth runs and reaches

- **Slooth's own code** is a mod that runs inside Claude Code; you install no other runtime for it. It works on files in your project folder, and on a tree file that you ask it to import, and makes no network requests.
- **GedFire** is a separate program that reads and changes your family-tree file. You install it yourself, as Prerequisites shows; Slooth installs nothing. It runs on your computer, makes no network requests and sends no telemetry.
- **Record sites** are reached by Claude, in its built-in browser or by a direct request, as the section above describes: the sites on your setup page, the sites you add there, and the pages a web search for an obituary leads to.
- **Commands.** For a direct request Claude may run a command such as `curl`. Claude Code asks your permission for a command as your settings direct.

## Privacy

Slooth has no server, no account and no telemetry, and it sends nothing to its author. If you add Slooth from Anthropic's directory, Anthropic shows the author counts of installs and of how often each skill runs.

- **What stays on your computer.** Your project folder holds everything Slooth keeps: `project.json`, your tree `master.ged`, and the folders `findings/`, `page-views/`, `cases/`, `research-reports/`, `media/` and `imports/`.
- **What leaves it.** Your conversation with Claude, with the records Claude reads, goes to Anthropic under the terms of your Claude plan. Your searches go to the record sites, under your own account where you are signed in.
- **Living people.** Your tree and your findings can hold details of living people. Slooth publishes nothing; what you share from the project folder is your decision.
- **Passwords.** Slooth never sees, types or stores a password.

## Troubleshooting

| What you see | What to do |
|---|---|
| Claude says the project is not set up | Say "Set up Slooth for my family history project." |
| Claude says `project.json` cannot be used | Run setup again; it corrects the file. |
| The setup page says it cannot find your project folder | Close the page and ask Claude to run setup again. |
| Setup says GedFire is not installed, or too old | Install or update it as Prerequisites shows, start a new session, and run setup again. |
| The GedFire tools are missing just after you installed GedFire | Start a new session once: GedFire was installed after this session began. |
| The GedFire tools are still missing | Run `gedfire --version` in a terminal. If the command is not found, install GedFire as Prerequisites shows, then start a new session. |
| Slooth's GedFire server "stands aside" | Your project runs its own GedFire server in `.mcp.json`. Slooth uses that one, so that two servers never write one tree. |
| A search stops for a sign-in, a captcha or a security check | Open Claude's Browser pane, sign in or pass the check yourself, then tell Claude to continue. |
| Slooth does not load | Check `claude --version` against the version under Install, and update Claude Code. |

## Support

Report a problem, or a security concern, at [github.com/morrillonline/slooth/issues](https://github.com/morrillonline/slooth/issues). For a problem with the family-tree file itself, use the [GedFire issues](https://github.com/morrillonline/GedFire/issues).

## Update

```
claude plugin update slooth@slooth
```

Or turn on auto-update for the `slooth` marketplace in `/plugin`.

## License

MIT — see [LICENSE](LICENSE).
