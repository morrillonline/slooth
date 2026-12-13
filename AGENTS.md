# Slooth — guide for agents working in this repository

Slooth packages genealogy research skills as a Claude Code plugin. The skills
are authored and tested in the `morrillonline/morrillonline` repository
(`C:\Users\jmorr\Documents\morrillonline`); this repository is what users
install.

## The founding rule

Slooth applies the rules of professional genealogy, no more and no less. It
weighs evidence by the rules Elizabeth Shown Mills sets out in her books,
above all *Evidence Explained*. It writes prose, the documentation of a
family, and citations in Register style and the *Chicago Manual of Style*.

Every other instruction in Slooth must be consistent with this rule. A rule
of method (what counts as evidence, how to weigh it, how to write it up)
must follow from it. A practical instruction (how to use a web site or a
tool) cannot follow from it, but must never contradict it. An instruction
that contradicts it is wrong: correct it or delete it. Each `SKILL.md`
states the rule in one sentence near its top, because a user's session
never loads this file.

## Working in this repository

- Agents may edit this repository (Jeff 2026-12-12).
- **Never commit or push without Jeff's explicit approval.** Give Jeff the
  git commands to run; do not run them yourself.
- Never list an AI agent as a co-author on a commit.
- Keep the skills free of any one family study's specifics (names, places,
  owner). Project specifics belong in each user's project file.
- Each skill folder name matches the `name` in its `SKILL.md`; users see it
  as `slooth:<name>`.
- `hooks/register.js` is Slooth's mod; it runs inside Claude Code, without Node.
  Run `claude plugin test .` after changing it.
- Run `claude plugin validate --strict .` before every release, and bump
  `version` in `.claude-plugin/plugin.json` for each release.

## Page style (for every web page a skill shows)

Follow `skills/setup/assets/setup.html`, which follows Jeff's Running pages:

- Paper `#f8f5ed` with faint 32px ruled lines, ink `#182526`, muted
  `#5c6862`, rules `#cdd3cb`, one teal accent `#0f6b63` (soft `#d9ebe4`),
  alert `#a14424`, and orange `#c2410c` only for unapplied changes.
- Sans (`'Helvetica Neue', Arial, sans-serif`) for everything except the
  page title, which is serif (`'Times New Roman', Times, serif`).
- Header: large serif h1, a sans subtitle, a 2px ink rule below.
- Sections with a 1px rule border and 6px corners, each headed by a
  numbered question ("1 Who are you researching?"), in the order the
  user decides; field labels in bold sans, in normal capitalisation.
- Help text of one short line, in plain words; an example in a field only
  where the field is not obvious, written "e.g. …". Fold a long reference
  list behind a `<details>` line.
- Inputs `#fffef9` with a `#aab4ad` border, 3px corners and a teal focus
  ring; checkboxes take the accent colour; never a disabled control shown
  only as decoration.
- Errors beside the field they are about, in the alert colour, kept up to
  date as the user fixes them, with the cursor moved to the first one.
- An Apply button that reads **Applied** (quiet outline) when the page
  matches what was applied, and **Apply changes** (orange, pulsing unless
  the user prefers reduced motion) after any edit, with a status line
  beside it; once applied, a done panel says what to do next.
- At most 900px wide; works at narrow side-pane widths; self-contained and
  works as a `file:` URL (no server, no external files).
