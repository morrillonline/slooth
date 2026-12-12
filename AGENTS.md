# Slooth — guide for agents working in this repository

Slooth packages genealogy research skills as a Claude Code plugin. The skills
are authored and tested in the `morrillonline/morrillonline` repository
(`C:\Users\jmorr\Documents\morrillonline`); this repository is what users
install.

- Agents may edit this repository (Jeff 2026-12-12).
- **Never commit or push without Jeff's explicit approval.** Give Jeff the
  git commands to run; do not run them yourself.
- Never list an AI agent as a co-author on a commit.
- Keep the skills free of any one family study's specifics (names, places,
  owner). Project specifics belong in each user's project file.
- Follow the standards of a professional genealogist, the citing of
  evidence, Register style and the *Chicago Manual of Style*, above every
  other rule.
- Each skill folder name matches the `name` in its `SKILL.md`; users see it
  as `slooth:<name>`.
- Run `claude plugin validate --strict .` before every release, and bump
  `version` in `.claude-plugin/plugin.json` for each release.

## Page style (for every web page a skill shows)

Follow `skills/setup/assets/setup.html`, which follows Jeff's Running pages:

- Paper `#f8f5ed` with faint 32px ruled lines, ink `#182526`, muted
  `#5c6862`, rules `#cdd3cb`, one teal accent `#0f6b63` (soft `#d9ebe4`),
  alert `#a14424`, and orange `#c2410c` only for unapplied changes.
- Georgia serif for headings and content; Trebuchet MS for labels, help
  text, buttons and status lines.
- Header: large serif h1, a sans subtitle, a 2px ink rule below.
- Fieldsets with a 1px rule border and 6px corners; legends and field
  labels in small uppercase letter-spaced sans.
- Inputs `#fffef9` with a `#aab4ad` border, 3px corners and a teal focus
  ring; checkboxes take the accent colour.
- An Apply button that reads **Applied** (quiet outline) when the page
  matches what was applied, and **Apply changes** (orange, pulsing unless
  the user prefers reduced motion) after any edit, with a status line
  beside it.
- At most 900px wide; works at narrow side-pane widths; self-contained and
  works as a `file:` URL (no server, no external files).
