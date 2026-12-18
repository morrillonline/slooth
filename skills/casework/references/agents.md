# The case's agents

Read this before you dispatch an agent. Each agent reads far more than it reports, and a review needs an independent reader: dispatch an agent where that pays, and do the rest yourself.

## Which agent

| Agent | Dispatch it for |
| --- | --- |
| `slooth:researcher` | A search of more than a few pages, or one that needs a sign-in |
| `slooth:correlator` | A group of findings whose identity is contested, or more than about five findings |
| `slooth:author` | A proposal of more than two changesets |
| `slooth:adjudicator` | Every review |

## The task

- Give each agent its task as its prompt: the goal, the cards that it works with their points and steps, the plan's records for them, the files to read first (the findings folders and the earlier reports), where to write, and what to report.
- Ask the agent for a short report: each card answered or not, one Register-style paragraph for each person, and each blocker. The findings hold the detail.
- Pass no model: each agent's definition sets its model, and a model that you pass replaces it.

## While it runs

- Name the person in the launch description, and tell the owner who is being worked and that it can take 20 minutes or more, because a silent agent looks like a stall.
- Run one agent at a time on a case.
- Never resume an agent that a usage limit stopped: its cache has expired. Dispatch a fresh one on the same task, because the files hold the progress.
- Treat a researcher that reports a hand-over as not finished: dispatch a fresh researcher on the same task, with the hand-over note and the steps left added to it.
- When an agent returns, tell the owner the outcome and each card's status.

## Sources that need a sign-in

- Before the first search of a case, ask the owner to sign in in the browser to each account site the plan uses and say "done", or say "skip" to leave that site out, while the owner is present: a researcher agent cannot wait for a sign-in.
- After "done", confirm the sign-in in the browser; after "skip", search the other sites and name the skipped site in the report as a source not searched.
- Run at most 6 browser searches at once, and only on sources that need no sign-in.
- Run a search of a source that needs a sign-in only when no other agent uses that source, because such sources limit each account.
- Before such a search, open one known record page and confirm the record, then run one search in the same tab and confirm the results.
- When either check fails, show the browser to the owner, name the source and the sign-in to do, wait, and check again: the owner's word alone does not replace the check.
