---
name: setup
description: Set up or change a Slooth family-history project — its name, a GEDCOM file or GEDZIP archive to import once into the master tree, the kind of research (my ancestors, descendants, a surname study, a lineage proof or one question) with the people it starts from, an optional generations limit and surname restriction, and FamilySearch access — which every other Slooth skill works from. Opens a Welcome to Slooth page in Claude's browser saves the answers to project.json in the project folder, merges a file to import into the master tree through GedFire, and loads the research purpose. Use when the project folder has no project.json yet (another Slooth skill sends the user here first), when the user starts a new genealogy project, asks to set up or configure Slooth, or wants to change the kind of research, the people or surnames it covers, the web sites, FamilySearch access or the tree to import.
---

# Slooth setup

Work as the genealogist opening a new project.

Setup shows a Welcome to Slooth page in Claude's browser and saves what the user enters to `project.json` at the root of the project folder, next to the master tree `master.ged`. Run it again to change the settings: the page opens with the saved values. The file format is in [references/settings.md](references/settings.md).

## Steps

1. **Load saved settings.** Note whether `master.ged` exists in the project folder. Read `project.json` there if it exists. Check it against [references/settings.md](references/settings.md). If it is malformed, tell the user what is wrong and continue with an empty page.
2. **Open the page.** Create the folder `.slooth` in the project folder with a `.gitignore` file in it that contains the one line `*`, so git never lists the folder, even when setup stops before step 6. Copy `assets/setup.html` in this skill's folder to `.slooth/setup.html`, then navigate the built-in browser to the copy as a `file:///` URL with forward slashes, for example `file:///C:/Genealogy/Ashby%20project/.slooth/setup.html`. The browser cannot run scripts on a page outside the project folder.
3. **Set up the page.** Run `sloothOpen("<full path of master.ged in the project folder>", <the settings from step 1 as a JSON object, or null>, <true if master.ged exists, else false>)` with the browser's javascript tool. Write the path with doubled backslashes inside the string. It returns `opened` for a new project and `loaded` for saved settings. The page shows where the tree is kept, and refuses Apply until the path is set.
4. **Hand over to the user.** For a new project, greet the user warmly and briefly, like a new phone on its first start, then send them to the page. Use this message, with the browser named as the user sees it:

   > **Hello, and welcome to Slooth.** 👋
   >
   > I'm your family sleuth. Let's set up your project — it takes about two minutes.
   >
   > I've opened the **Welcome to Slooth** page in the browser. Go there, fill in the form, and click **Apply**. Then come back here and say **done**.
   >
   > Tip: a free FamilySearch account is a good idea, because it holds most of the records I search. You sign in to it yourself; I never see your password.

   For saved settings, say in one sentence that the page shows the current plan, and to change it, click **Apply changes**, and say **done**. Then stop and wait.
5. **Read the result.** When the user says done, run `sloothSettings(0)` with the browser's javascript tool. It returns `<k>/<n> <text>`: run `sloothSettings(1)`, `sloothSettings(2)` and so on until `k` equals `n`, and join the texts in order. The joined text is the plan as JSON. If it returns `not applied`, the user has not pressed Apply, or changed the page after it (the button reads **Apply changes**): say so and wait again.
6. **Check and save.** Check the JSON against [references/settings.md](references/settings.md). When it passes, write it to `project.json` in the project folder with two-space indents. Keep the page and the `.slooth` folder for step 8.
7. **Check GedFire.** Run `gedfire --version`. If it is not installed, or its version is older than 4.2.40, stop setup and tell the user these things in plain words:
   - GedFire is required, not optional: Slooth does all its work on the family tree through it, so without it Slooth will not work.
   - To install or update it, they follow the Prerequisites section of Slooth's README (https://github.com/morrillonline/slooth#prerequisites), then start a new Claude Code session and run setup again. Their answers on the page are saved.
   - GedFire runs on this computer, makes no network requests and sends no telemetry, so GedFire sends none of their data to anyone. Claude reads the parts of the tree that it works on, and those go to Anthropic like the rest of the conversation.

   Never install GedFire yourself.
8. **Merge a file to import.** Call the `mcp__slooth__init_project` tool. GedFire's server made `master.ged`, empty, when the session started, and this tool merges a pending import into it through that server; the research adds every other person by a reviewed changeset. Tell the user what it reported, including a failure. After an import, read `project.json` again and run `sloothOpen` as in step 3 with it, so the page shows the file as processed; then tell the user that the people GedFire left out and the facts that differ are listed in `import-report.json`. Then delete the `.slooth` folder.
9. **Load the research purpose.** Run the research-purpose skill, on every run of setup. Its instructions replace any purpose file read earlier in this session, because the kind of research may have changed.
10. **Confirm and begin.** Tell the user what was saved and describe the project in one sentence. Then begin the research at once, by the purpose file the research-purpose skill loaded: never ask the user to start a new session. If the GedFire tools are not available although `gedfire --version` works, GedFire was installed after this session started: ask the user to start a new session once, and stop.

## When the browser cannot open the page

If the browser is not available or refuses the `file:///` URL, ask the page's questions in the chat instead, one group at a time: project; the user's family-tree website, if any; research targets (the tree to import once, the kind of research, then the fields that kind uses, as listed in [references/settings.md](references/settings.md)); which account sites the user has an account for, and any other web sites the user wants searched (each a name and a web address, written with group `added`).
Also ask for the user's notes on where the family's records are, if any (`sourceNotes`). For a surname study with no `master.ged` and no file to import, also ask for one person to start the tree with. Write `webResources` with every site on the page, as the page does. Then read the plan back to the user in one sentence, as the page's summary does, and continue at step 6.

## Rules

- Write only `project.json` yourself; only GedFire writes `master.ged`. Never edit `project.json` outside setup: a change to the project means running setup again.
- Never ask for, see or type a password. The user signs in to each account site themselves.
- Keep every value exactly as the user entered it.
- After a file is imported, the page shows its path read-only with the import date, so the user cannot change it or import it again.
- The user may change the kind of research at any time. Setup keeps every field of `researchTargets` as the user left it, so switching back finds the old settings.
