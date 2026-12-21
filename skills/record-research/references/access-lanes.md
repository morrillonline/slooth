# Access lanes — hygiene and mechanics

Read this before the first search, and again before you call a source blocked.

## Sites that refuse Claude

- Read a site's robots.txt before your first call to it, in any lane. Use no page of a site whose robots.txt disallows `Claude-User` by name: that agent is Claude reading a page for a person, so the site refuses this research.
- Treat a rule that names only a training or search crawler (`ClaudeBot`, `anthropic-ai`, `GPTBot`, `Claude-SearchBot`) as no refusal: it governs crawling, not one person's research.

## Direct-fetch hygiene

- Send `Mozilla/5.0 (compatible; GenealogyResearch/1.0)` on every request. Identify the bot honestly, and never pretend to be a real browser to get past detection.
- Make a direct request only to a path that robots.txt allows for `*`. Read a path that it disallows in the browser, a page at a time.
- Confirm three things before you call a source blocked: you sent that User-Agent, you retried a bare reset over IPv4, and you backed off and retried slower after a 429 or 5xx answer. Record the diagnosis and the date in your notes.

## Browser lane mechanics

- Use Claude's built-in browser (`mcp__Claude_Browser__*`) for a browser-lane source, because it keeps the owner's own sign-ins. Never use a scripted fetch there.
- Load the browser tools with one `ToolSearch` call, and start each session in a new tab (`tabs_context`, then `tabs_create`). Never reuse another agent's tab.
- Use a direct-fetch lane that the source allows when the browser is unavailable, or stop and report the blocker.
- Do each page in one call: put the `navigate`, the wait and the reading in one `browser_batch` call, because every separate call reads your whole context again.
- Add to the same batch the other pages you already mean to open, such as several records from one results list.
- Take page text from `get_page_text`, not from `javascript_tool` output, which stops at about 1,000 characters. For a FamilySearch results page or a long page, use the page readers ([page-readers.md](page-readers.md)).
- Never change or re-encode text to get it past a `[BLOCKED: …]` answer, because the block is a safety control. Read the page with `get_page_text`, or return only the identifier you need, and report the block.
- Write a script or a long capture spec to a file with the Write tool, then run it. A shell here-document that holds apostrophes can fail to parse, and one with no body can hang the shell.
- On Windows, set `PYTHONIOENCODING=utf-8` before a script prints page text: the default code page fails on many characters.
- To read a long script result, write it into an `<article>` at the top of the page, then call `get_page_text` in the same batch.
- Keep script state on `window`, never in a `const`, which does not last between calls. A navigation removes the page's scripts, so search in one tab and open records in a second tab.
- Save a page image to a file and read the file when the source allows a direct fetch. A large image opened in the browser can freeze its screenshots.
- Find a record through the site's index or transcription where one exists, and open the images that hold it. Never page through a whole collection image by image to look for a name.
- Give expensive image reading to a subagent as one bounded task that returns the reading, the confidence and the reason for any doubt, so that the images stay out of your own context.

## Sign-in check

- Check the sign-in yourself before the first search of a session on a site that needs one, because a signed-out search returns less and looks like a negative.
- Use the check in the site's source file. For a site without one, open a known record page and run one search in the same tab, and confirm both.
- When the check fails, search nothing on that site: show the owner the Browser pane, name the site and the sign-in to do, wait, and check again. The owner's word alone does not replace the check.
- A subagent cannot wait for the owner: it reports "<site> sign-in needed" and stops.
- Never sign in yourself, and never read or type a password. On a captcha, a challenge or a lockout, show the owner the Browser pane, say what to do, and stop.
- Pause a target that needs a sign-in while open-source work continues; never skip it silently. Use the owner's account as the owner would use it, and say in each such finding's notes that it came through the account. Name once any rule of the site that puts the account at risk, then follow the owner's direction.
