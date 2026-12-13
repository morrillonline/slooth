---
name: setup
description: Set up or change a Slooth family-history project — its name, a GEDCOM file to import once into the master tree, the kind of research (my ancestors, descendants, a surname study, a lineage proof or one question) with the people it starts from, an optional generations limit and surname restriction, and FamilySearch access — which every other Slooth skill works from. Opens a Welcome to Slooth page in Claude's browser and saves the answers to project.json in the project folder. Use when the project folder has no project.json yet (another Slooth skill sends the user here first), when the user starts a new genealogy project, asks to set up or configure Slooth, or wants to change the kind of research, the people or surnames it covers, the web sites, FamilySearch access or the tree to import.
---

# Slooth setup

Apply the rules of professional genealogy, no more and no less: the rules of evidence in Elizabeth Shown Mills's books, and Register style with the _Chicago Manual of Style_ for prose, family documentation and citations.

Setup shows a Welcome to Slooth page in Claude's browser and saves what the user enters to `project.json` at the root of the project folder, next to the master tree `master.ged`. Run it again to change the settings: the page opens with the saved values. The file format is in [references/settings.md](references/settings.md).

## Steps

1. **Load saved settings.** Read `project.json` in the project folder if it exists. Check it against [references/settings.md](references/settings.md). If it is malformed, tell the user what is wrong and continue with an empty page.
2. **Open the page.** Navigate the built-in browser to `assets/setup.html` in this skill's folder as a `file:///` URL with forward slashes, for example `file:///C:/Users/<user>/.claude/plugins/.../skills/setup/assets/setup.html`.
3. **Set up the page.** Run `sloothOpen("<full path of master.ged in the project folder>", <the settings from step 1 as a JSON object, or null>)` with the browser's javascript tool. Write the path with doubled backslashes inside the string. It returns `opened` for a new project and `loaded` for saved settings. The page shows where the tree is kept, and refuses Apply until the path is set.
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
6. **Check and save.** Check the JSON against [references/settings.md](references/settings.md). When it passes, write it to `project.json` in the project folder with two-space indents.
7. **Confirm.** Tell the user the file was saved and describe the project in one sentence.

## When the browser cannot open the page

If the browser is not available or refuses the `file:///` URL, ask the page's questions in the chat instead, one group at a time: project; the user's family-tree website, if any; research targets (the tree to import once, the kind of research, then the fields that kind uses, as listed in [references/settings.md](references/settings.md)); which account sites the user has an account for. Write `webResources` with every site on the page, as the page does. Then read the plan back to the user in one sentence, as the page's summary does, and continue at step 6.

## Rules

- Write only `project.json`. Never edit it outside setup: a change to the project means running setup again.
- Never ask for, see or type a password. The user signs in to each account site themselves.
- Keep every value exactly as the user entered it.
- After a file is imported, the page shows its path read-only with the import date, so the user cannot change it or import it again.
