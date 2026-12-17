# Copilot Instructions — storybook-addon-html

## Project Identity

This is `@whitespace/storybook-addon-html`, an open-source Storybook 10 addon that
extracts rendered HTML from stories and displays it in a panel with syntax highlighting.

The repo is at: https://github.com/whitespace-se/storybook-addon-html

## Active Work: CSS Extraction Feature

We are adding a **CSS extraction** capability so the addon produces self-contained
HTML + CSS snippets. Read the skills for full context:

- `.github/skills/addon-architecture/SKILL.md` — how the addon works today
- `.github/skills/css-extraction-feature/SKILL.md` — detailed design for the CSS feature
- `.github/skills/development-workflow/SKILL.md` — how to build, run, and test

## Key Conventions

1. **TypeScript strict mode** — all code must pass strict TypeScript checks
2. **No runtime dependencies** — only peer-depend on `storybook` and `prettier`
3. **Storybook 10 APIs** — use `storybook/*` import paths, not `@storybook/*` internals
4. **Three entry points** — manager (UI), preview (iframe), node (preset)
5. **Backward compatible** — CSS extraction must be opt-in, existing API unchanged
6. **Open-source PR** — code will be submitted as a PR to the upstream repo;
   the `.github/skills/` folder is gitignored and must NOT be part of the PR

## Don'ts

- Don't add runtime dependencies (everything must come from Storybook or Prettier peer deps)
- Don't break existing `parameters.html` API
- Don't use `@storybook/` import paths — use `storybook/` paths (Storybook 10 convention)
- Don't modify `.github/skills/` files as part of PR-ready changes
