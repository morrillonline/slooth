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
that contradicts it is wrong: correct it or delete it.

Design and write every skill by this rule. A user's session never loads this
file, so each skill states only what the rule requires of its own work, in
its own terms. Check a change to a rule of method against *Evidence
Explained* before you make it.

## Design requirement: one prerequisite, installed by the user

Slooth follows the plugin directory's standard practice for a local MCP
server: the user installs the server's program, and the plugin starts it.

- **GedFire is the one prerequisite besides Claude Code.** The README's
  Prerequisites section says how to install it and which version Slooth was
  tested with. Raise that version, and the one setup's step 7 checks, when
  Slooth needs a newer GedFire.
- **Never install software from Slooth:** not from a skill, a hook or the
  mod. Setup checks for GedFire and, when it is missing, sends the user to
  the README's install steps.
- **Never add another prerequisite.** Anything else Slooth needs ships in the
  package, as code in the mod.

## Design requirement: Claude Code only

Slooth is built for Claude Code only. Use its features, such as mods, freely.
Do not add code, fallbacks or instructions for other agent frameworks, such as
VS Code Copilot.

## Design requirement: GedFire is the only way to edit a GEDCOM file

Slooth never edits a GEDCOM file by hand: not with a file-writing tool, a
script or mod code. Every edit goes through the GedFire MCP tools. Neither
Slooth nor a mod creates the master tree: GedFire's server makes an empty
`master.ged` when it starts without one, and casework adds the first person
by changeset.

The mod states this rule at session start and refuses a file tool's write to
a `.ged` file. Do not repeat the rule in a skill.

## Design requirement: state each instruction once

Never copy an instruction into a second file. A rule that binds every session
belongs in the mod, which tells each session and can enforce it.

## Working in this repository

- Agents may edit this repository (Jeff 2026-12-12).
- **Never commit or push without Jeff's explicit approval.** Give Jeff the
  git commands to run; do not run them yourself.
- Never list an AI agent as a co-author on a commit.
- Keep the skills free of any one family study's specifics (names, places,
  owner). Project specifics belong in each user's project file.
- Each skill folder name matches the `name` in its `SKILL.md`; users see it
  as `slooth:<name>`.
- `hooks/` holds Slooth's mod; it runs inside Claude Code, without Node. Put
  any code a skill needs there, as a tool, not in a script, so users install no
  runtime. Run `claude plugin test .` after changing it.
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
