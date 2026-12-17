# Skill: Development Workflow

## Prerequisites

- Node.js (see `.nvmrc` for version)
- pnpm v10+

## Setup

```bash
cd C:\dev\storybook-addon-html
pnpm install
```

## Key Commands

```bash
pnpm build            # Build the addon (tsup → dist/)
pnpm storybook        # Start Storybook dev server on port 6006
pnpm start            # Build in watch mode + Storybook (parallel)
pnpm lint             # ESLint
pnpm lint:fix         # ESLint with --fix
pnpm format           # Prettier format all files
```

## Development Flow

1. Run `pnpm start` — this watches for source changes and runs Storybook simultaneously
2. Edit files in `src/` — changes rebuild automatically
3. Test in the Storybook UI at `http://localhost:6006`
4. The addon panel appears as "HTML" tab in the addons panel below each story

## Build Output

`tsup` produces three bundles in `dist/`:
- `manager.js` — loaded by Storybook manager (outer UI)
- `preview.js` — loaded in preview iframe (where stories render)
- `preset.js` — loaded in Node.js during Storybook startup
- `index.js` + `index.d.ts` — public API for portable stories

## Testing Changes in Another Project

To test the addon locally in the Valuation Portal (or any consuming project):

```bash
# In the addon repo
pnpm build

# In the consuming project
pnpm link C:\dev\storybook-addon-html
```

Or use `file:` protocol in the consuming project's `package.json`:
```json
"@whitespace/storybook-addon-html": "file:../storybook-addon-html"
```

Then restart Storybook in the consuming project.

## Code Style

- **Prettier** — config in `.prettierrc` (run `pnpm format`)
- **ESLint** — config in `eslint.config.js` (run `pnpm lint`)
- **TypeScript** — strict mode, all `noImplicit*` flags enabled
- **No runtime dependencies** — addon must only peer-depend on `storybook` and `prettier`
- **Import pattern** — use `storybook/*` import paths (not `@storybook/` internal paths)

## Adding New Source Files

If you add a new entry point, add it to `package.json → bundler` under the appropriate
category:
- `managerEntries` — runs in manager UI
- `previewEntries` — runs in preview iframe
- `nodeEntries` — runs in Node.js

Also update `package.json → exports` for any new public exports.

Non-entry-point files (like a `css-extractor.ts` utility) just need to be imported
by an existing entry point — tsup will bundle them automatically.

## Project Structure

```
src/
├── components/
│   └── Panel.tsx          # Manager panel component
├── stories/               # Demo stories for development
│   ├── Button.tsx
│   ├── button.css
│   ├── Button.stories.ts
│   ├── Header.tsx
│   ├── header.css
│   ├── Header.stories.ts
│   ├── Page.tsx
│   ├── page.css
│   └── Page.stories.ts
├── constants.ts           # ADDON_ID, PANEL_ID, PARAM_KEY, EVENTS
├── index.ts               # Public export (definePreviewAddon)
├── manager.tsx            # Manager registration
├── preset.ts              # Node preset (build hooks)
├── preview.ts             # Preview annotations (decorators)
├── types.ts               # TypeScript interfaces
└── withHTML.ts            # Core decorator (HTML extraction)
```
