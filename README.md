# Storybook Addon HTML

This addon for Storybook adds a panel tab that displays the rendered HTML and, optionally, extracted CSS for each story.

![Animated preview](https://raw.githubusercontent.com/whitespace-se/storybook-addon-html/main/image.gif)

## Requirements

### Storybook 10.x and 11.x

Use this version of the addon.

### Storybook 9.x

Use version 8.x of this addon.

## Installation

Install the addon with your package manager.

```sh
npm i --save-dev @whitespace/storybook-addon-html

pnpm add -D @whitespace/storybook-addon-html

yarn add -D @whitespace/storybook-addon-html
```

## Register addon

```ts
// .storybook/main.ts
import type { StorybookConfig } from '@storybook/your-framework';

const config: StorybookConfig = {
  // ...
  addons: ['@whitespace/storybook-addon-html'],
};

export default config;
```

## Usage

All options are configured under the `html` story parameter.

### `css`

CSS extraction is opt-in. Enable it per story, component, or globally to show CSS and
combined HTML + CSS views in the panel.

```ts
export const parameters = {
  html: {
    css: {
      enabled: true, // default: false
      includeCustomProperties: true, // default: false
      includeMediaQueries: true, // default: true
      includeLayerRules: true, // default: true
      includeFontFace: false, // default: false
      includeKeyframes: false, // default: false
      transform: (css: string) => css, // optional, runs before formatting
    },
  },
};
```

Matching ignores pseudo-classes and pseudo-elements, so rules for states such as
`:hover` and `::before` are included even when inactive. This can include extra
rules. Styles inherited from ancestors outside the captured root, such as `body`
font and color, are not extracted; add them to the snippet separately. Cross-origin
stylesheets that the browser does not allow access to are also omitted. Custom
property extraction includes `:root` and `*` rules containing only custom properties;
font-face extraction includes all accessible top-level `@font-face` rules, and
keyframes are included only when referenced by an element's current computed style.

### `root`

Override the wrapper selector used to capture HTML.

```ts
export const parameters = {
  html: {
    root: '#my-custom-wrapper', // default: '#storybook-root, #root'
  },
};
```

If no element matches the `root` selector in a story, the addon falls back to the default root, so the panel still shows the story's HTML.

#### Showing only the story's HTML (ignoring decorators)

The panel shows everything rendered in the canvas, including markup added by decorators. To leave the decorator markup out, give the element that wraps the story an id or class and point `root` at it:

```tsx
// .storybook/preview.tsx
const preview: Preview = {
  decorators: [
    (Story) => (
      <div className="my-layout">
        <div id="story-wrapper">
          <Story />
        </div>
      </div>
    ),
  ],
  parameters: {
    html: {
      root: '#story-wrapper',
    },
  },
};
```

Stories that are rendered without the wrapper (for example stories that skip the decorator) fall back to the default root.

### `removeComments`

Remove comments from captured HTML. Set to `true` for all comments, or pass a `RegExp` to remove matching comments only.

```ts
export const parameters = {
  html: {
    removeComments: /^\s*remove me\s*$/,
  },
};
```

### `removeEmptyComments`

Remove empty comments like `<!---->` and `<!-- -->`.

```ts
export const parameters = {
  html: {
    removeEmptyComments: true,
  },
};
```

### `removeAttributes`

Remove attributes from captured HTML, e.g. attributes added by your framework such as Angular's `_ngcontent-*` and `ng-reflect-*`. Pass one of:

- an array of attribute names (case-insensitive)
- a `RegExp` tested against each attribute name
- a function `(name, value, element) => boolean` that returns `true` for attributes to remove

```ts
export const parameters = {
  html: {
    removeAttributes: ['data-testid'],
    // or
    removeAttributes: /^(_ngcontent|_nghost|ng-reflect)/,
    // or
    removeAttributes: (name, value, element) => element.tagName === 'BUTTON' && name.startsWith('data-'),
  },
};
```

Attributes are removed from a copy of the story's HTML, so the rendered story is not affected.

### `collapseEmptyAttributes`

Render attributes with an empty value as bare attributes, e.g. `<input checked>` instead of `<input checked="">`. This applies to every attribute whose value is empty (so `alt=""` becomes `alt`, which means the same thing in HTML). Text and other attribute values that contain `=""` are left as they are.

```ts
export const parameters = {
  html: {
    collapseEmptyAttributes: true,
  },
};
```

`removeAttributes` and `collapseEmptyAttributes` are applied first, then `removeEmptyComments`, `removeComments` and `transform`.

### `highlighter`

Configure syntax highlighter rendering in the panel.

```ts
export const parameters = {
  html: {
    highlighter: {
      showLineNumbers: true, // default: false
      wrapLines: false, // default: true
    },
  },
};
```

### `transform`

Transform output HTML before rendering.

```ts
export const parameters = {
  html: {
    transform: (code: string) => code.replace(/(?:_nghost|ng-reflect).*?="[\S\s]*?"/g, ''),
  },
};
```

### `panelTitle`

Change the title of the panel tab.

```ts
export const parameters = {
  html: {
    panelTitle: 'Markup', // default: 'HTML'
  },
};
```

Set it in `.storybook/preview.ts` to rename the tab for all stories.

### `disable`

Hide/disable the panel for a story.

```ts
export const parameters = {
  html: {
    disable: true,
  },
};
```

The HTML is not captured at all for stories where the panel is disabled.

## Performance

The HTML is formatted with Prettier in the manager, and only while the HTML panel is the selected panel. Prettier is not loaded in the preview iframe, and stories render without any formatting work while another panel is open. When you switch to the HTML panel, the current HTML is formatted and shown.
