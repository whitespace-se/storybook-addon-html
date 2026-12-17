# Skill: storybook-addon-html Architecture

## Overview

`@whitespace/storybook-addon-html` is a Storybook 10 addon that extracts the rendered HTML
from each story and displays it in a panel with syntax highlighting. The addon follows
Storybook's standard three-entry-point architecture.

## Tech Stack

- **TypeScript** (strict) — all source code
- **tsup** — bundler (configured via `tsup.config.ts`)
- **pnpm** (v10) — package manager
- **Storybook 10** — peer dependency
- **Prettier** (standalone, browser build) — HTML formatting
- **React** — used in manager UI (`Panel.tsx`)
- **Vite** — used for Storybook dev server

## Entry Points

The addon has three entry points (defined in `package.json` → `bundler`):

### 1. Preview Entry (`src/preview.ts` + `src/index.ts`)

Runs **inside the preview iframe** (where stories render).

- `src/preview.ts` — exports `ProjectAnnotations` with `decorators: [withHTML]`
- `src/index.ts` — wraps the preview annotations in `definePreviewAddon()` for
  Storybook's portable stories / CSF factories
- `src/withHTML.ts` — the core decorator:
  1. After each story renders, grabs `innerHTML` from the story root element
     (default selector: `#storybook-root, #root`)
  2. Optionally removes comments and applies a `transform` function
  3. Formats the HTML with Prettier (browser build)
  4. Emits `EVENTS.CODE_UPDATE` via Storybook channel with `{ code, options }`

### 2. Manager Entry (`src/manager.tsx`)

Runs **in the Storybook manager UI** (the outer shell).

- Registers the addon (`ADDON_ID = 'storybook/html'`)
- Adds a panel (`PANEL_ID = 'storybook/html/panel'`) visible in "story" viewMode
- `src/components/Panel.tsx`:
  - Listens for `EVENTS.CODE_UPDATE` channel events
  - Stores the code in addon state
  - Renders it via `<SyntaxHighlighter language="html" copyable padded>`

### 3. Node Entry (`src/preset.ts`)

Runs **in Node.js** during Storybook startup. Currently a no-op passthrough for
`viteFinal` and `webpack` configs.

## Key Files

| File | Purpose |
|---|---|
| `src/withHTML.ts` | Core decorator — extracts HTML from story root, formats it, emits event |
| `src/components/Panel.tsx` | Manager panel — receives HTML via channel, renders with SyntaxHighlighter |
| `src/constants.ts` | Shared IDs and event names |
| `src/types.ts` | TypeScript interfaces (`Parameters`, `CodeUpdatePayload`) |
| `src/preview.ts` | Preview annotations (auto-applies `withHTML` decorator) |
| `src/index.ts` | Public export for portable stories |
| `src/manager.tsx` | Manager registration (panel) |
| `src/preset.ts` | Node preset (build config hooks) |

## Communication Flow

```
[Preview iframe]                    [Manager UI]
     |                                   |
  withHTML decorator                     |
     |                                   |
  story renders → grab innerHTML         |
     |                                   |
  format with Prettier                   |
     |                                   |
  emit(CODE_UPDATE, {code, options}) ──→ Panel receives event
     |                                   |
     |                              setState({code})
     |                                   |
     |                              <SyntaxHighlighter>
```

## Configuration

Users configure the addon via `parameters.html` on stories or globally:

```ts
// types.ts
interface Parameters {
  disable?: boolean;             // Disable the addon for a story
  highlighter?: {
    showLineNumbers?: boolean;   // Show line numbers in panel
    wrapLines?: boolean;         // Wrap long lines
  };
  root?: string;                 // CSS selector for root element (default: '#storybook-root, #root')
  removeEmptyComments?: boolean; // Remove <!-- --> comments
  removeComments?: boolean | RegExp; // Remove all or matching comments
  transform?: (code: string) => string; // Custom HTML transform
}
```

## Build System

- `tsup.config.ts` reads `package.json → bundler` to determine entries
- Three separate tsup configs are generated:
  - **Manager**: browser platform, esnext target, no types
  - **Preview**: browser platform, esnext target, **with types** (`.d.ts`)
  - **Node**: node platform, node20.19 target, no types
- Output goes to `dist/`
- All configs: ESM format, tree-shaking enabled, splitting enabled

## Dependencies

- **Peer deps**: `storybook ^10`, `prettier ^3.7.1`
- **No runtime deps** — all Storybook APIs imported from `storybook/*` paths
- **External**: `react`, `react-dom`, `@storybook/icons` (provided by Storybook)

## Storybook APIs Used

| Import | Source | Context |
|---|---|---|
| `useChannel` | `storybook/preview-api` | Preview — emit events |
| `useEffect` | `storybook/preview-api` | Preview — run after render |
| `useAddonState` | `storybook/manager-api` | Manager — persistent panel state |
| `useChannel` | `storybook/manager-api` | Manager — receive events |
| `useParameter` | `storybook/manager-api` | Manager — read story parameters |
| `AddonPanel` | `storybook/internal/components` | Manager — panel wrapper |
| `SyntaxHighlighter` | `storybook/internal/components` | Manager — code display |
| `addons.register` | `storybook/manager-api` | Manager — addon registration |
| `addons.add` | `storybook/manager-api` | Manager — panel registration |
| `definePreviewAddon` | `storybook/internal/csf` | Index — portable stories |
