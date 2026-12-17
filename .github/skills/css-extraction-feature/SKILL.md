# Skill: CSS Extraction Feature — Design & Implementation Guide

## Goal

Add a CSS extraction capability to `@whitespace/storybook-addon-html` so that the panel
can show a **self-contained HTML + CSS snippet** — ready to paste into any context
(email, CMS, documentation, design handoff) without needing the original framework or
build tooling.

## Problem Statement

Currently the addon extracts rendered HTML only. But the HTML relies on CSS that is:
- Injected by framework build tools (Vite, webpack)
- Spread across `<style>` tags and `<link>` stylesheets in the preview iframe
- Often using CSS Modules, CSS-in-JS, or utility classes

Without the matching CSS, the extracted HTML is unstyled and not useful as a standalone snippet.

## Feature Requirements

### Must Have
1. **Extract CSS rules** that apply to elements in the story's rendered HTML
2. **Display CSS** in the panel (new tab or combined view)
3. **Self-contained output** — a `<style>` block + HTML that renders correctly standalone
4. **Configurable** — users can enable/disable CSS extraction via `parameters.html`
5. **Copy button** — one-click copy of the combined HTML+CSS
6. **No breaking changes** — existing `parameters.html` API must remain backward-compatible

### Should Have
7. **CSS formatting** — prettify the extracted CSS (Prettier has a CSS parser)
8. **Media query support** — include `@media` rules that contain matching selectors
9. **CSS custom properties** — option to include `:root` / `*` custom property declarations
10. **Deduplication** — don't emit the same rule twice

### Nice to Have
11. **Scoping option** — optionally wrap output in a scoping class to avoid conflicts
12. **Font-face extraction** — include `@font-face` rules for fonts used by the component
13. **Keyframe extraction** — include `@keyframes` referenced by matching `animation` properties

## Technical Design

### Phase 1: CSS Extraction in the Preview (browser side)

**Where**: `src/withHTML.ts` (or a new `src/css-extractor.ts` module)

**How**: Use the browser's CSSOM API to match stylesheets against rendered elements.

```ts
function extractCSS(root: Element, parameters: Parameters): string {
  const matchingRules: string[] = [];

  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      // Cross-origin stylesheet — skip
      continue;
    }

    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSStyleRule) {
        // Check if any element in the story root matches this selector
        if (root.querySelector(rule.selectorText) || root.matches(rule.selectorText)) {
          matchingRules.push(rule.cssText);
        }
      } else if (rule instanceof CSSMediaRule) {
        // Check nested rules inside @media blocks
        const nestedMatches = extractMediaRuleMatches(root, rule);
        if (nestedMatches.length > 0) {
          matchingRules.push(`@media ${rule.conditionText} {\n${nestedMatches.join('\n')}\n}`);
        }
      } else if (rule instanceof CSSLayerBlockRule) {
        // CSS @layer — check nested rules
        const nestedMatches = extractLayerRuleMatches(root, rule);
        if (nestedMatches.length > 0) {
          matchingRules.push(`@layer ${rule.name} {\n${nestedMatches.join('\n')}\n}`);
        }
      }
      // TODO: @keyframes, @font-face (Phase 2+)
    }
  }

  return matchingRules.join('\n\n');
}
```

**Key considerations**:
- `document.styleSheets` is available in the preview iframe where stories render
- Cross-origin stylesheets (e.g., Google Fonts CDN) will throw on `.cssRules` access — must
  wrap in try/catch
- CSS Modules generate unique class names like `.button_abc123` — these will match correctly
  since we check against the actual DOM elements
- `CSSStyleRule.selectorText` may contain comma-separated selectors like `.a, .b` — need to
  handle multi-selector rules (split and check each)
- Complex selectors with combinators (`.parent > .child`) need the full root subtree check

**Selector matching edge cases**:
```ts
function elementMatchesSelector(root: Element, selector: string): boolean {
  try {
    // Split comma-separated selectors and check each independently
    return selector.split(',').some(sel => {
      const trimmed = sel.trim();
      // Check if root itself matches or any descendant matches
      return root.matches(trimmed) || root.querySelector(trimmed) !== null;
    });
  } catch {
    // Invalid selector — skip
    return false;
  }
}
```

### Phase 2: Extend the Channel Event

**File**: `src/types.ts`

Add CSS to the payload:

```ts
export interface CodeUpdatePayload {
  code: string;        // HTML (existing)
  css: string;         // CSS (new)
  options: Parameters;
}
```

**File**: `src/withHTML.ts`

After getting HTML, also extract CSS and send both:

```ts
emit(EVENTS.CODE_UPDATE, {
  code: prettifiedHtml,
  css: prettifiedCss,
  options: parameters
});
```

### Phase 3: Update the Panel UI

**File**: `src/components/Panel.tsx`

Add view modes and CSS display:

```tsx
type ViewMode = 'html' | 'css' | 'combined';

// In the panel state:
interface PanelState {
  code: string;    // HTML
  css: string;     // CSS
  viewMode: ViewMode;
}

// Combined output:
function getCombinedCode(html: string, css: string): string {
  if (!css.trim()) return html;
  return `<style>\n${css}\n</style>\n\n${html}`;
}
```

The panel should render tabs/buttons to switch between views and use
`<SyntaxHighlighter language="css">` for the CSS-only view.

### Phase 4: Configuration

**File**: `src/types.ts`

```ts
export interface Parameters {
  // ... existing fields ...
  css?: {
    enabled?: boolean;          // Enable CSS extraction (default: false for backward compat)
    includeCustomProperties?: boolean;  // Include :root CSS custom properties
    includeMediaQueries?: boolean;      // Include @media rules (default: true)
    includeFontFace?: boolean;          // Include @font-face rules
    includeKeyframes?: boolean;         // Include @keyframes rules
    includeLayerRules?: boolean;        // Include @layer rules (default: true)
    scoping?: string | false;          // Wrap in a scoping class, or false
    transform?: (css: string) => string; // Custom CSS transform
  };
}
```

Usage in a story:

```ts
export default {
  parameters: {
    html: {
      css: {
        enabled: true,
        includeCustomProperties: true,
      },
    },
  },
};
```

## File Changes Summary

| File | Change |
|---|---|
| `src/css-extractor.ts` | **NEW** — CSS extraction logic using CSSOM |
| `src/withHTML.ts` | Call `extractCSS()`, include CSS in event payload |
| `src/types.ts` | Add `css` to `Parameters` and `CodeUpdatePayload` |
| `src/components/Panel.tsx` | Add view mode tabs, CSS display, combined output |
| `src/constants.ts` | No changes needed (same event) |

## Testing Strategy

1. **Unit tests** for `css-extractor.ts`:
   - Mock `document.styleSheets` with various rule types
   - Test selector matching logic
   - Test cross-origin error handling
   - Test media query extraction
   - Test deduplication

2. **Integration tests** with Storybook stories:
   - Button story with plain CSS → verify extracted CSS matches
   - Story with CSS Modules → verify generated class names match
   - Story with media queries → verify media queries included
   - Story with `css.enabled: false` → verify no CSS extracted

3. **Visual testing**:
   - Panel renders correctly with tabs
   - Combined output is valid HTML with embedded `<style>`

## Important Notes for Implementation

- **This is an open-source project** — the PR should follow the existing code style
  (Prettier config, ESLint, TypeScript strict mode)
- **Backward compatibility** — CSS extraction should be **opt-in** (`css.enabled: false`
  by default) to avoid surprising existing users
- **Performance** — iterating all stylesheets on every render could be expensive;
  consider debouncing or caching
- **The preview iframe** has access to all stylesheets (they're injected there by
  Vite/webpack), so `document.styleSheets` will contain all relevant CSS
- **Prettier standalone** already supports CSS formatting via `prettier/plugins/postcss` —
  use it for CSS prettification
- **`CSSLayerBlockRule`** is important — many modern projects (including the Valuation Portal
  that motivated this feature) use `@layer` extensively
