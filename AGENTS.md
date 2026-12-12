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
