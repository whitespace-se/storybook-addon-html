import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { URL } from 'node:url';
import ts from 'typescript';

const source = await readFile(new URL('../src/css-extractor.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { extractCSS } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);

class StyleRule {
  constructor(selectorText) {
    this.selectorText = selectorText;
    this.cssText = `${selectorText} { color: red; }`;
    this.style = { length: 0 };
  }
}

class MediaRule {
  constructor(...rules) {
    this.conditionText = '(min-width: 1px)';
    this.cssRules = rules;
  }
}

class LayerRule {
  constructor(...rules) {
    this.name = 'components';
    this.cssRules = rules;
  }
}

globalThis.CSSStyleRule = StyleRule;
globalThis.CSSMediaRule = MediaRule;
globalThis.CSSLayerBlockRule = LayerRule;
globalThis.CSSKeyframesRule = class {};
globalThis.CSSFontFaceRule = class {};

test('extracts inactive pseudo rules without changing their output selectors', () => {
  const selectors = [
    '.button:hover',
    '.button::before',
    '.button:focus-visible',
    '.button:not(:is(:hover, :focus))',
    '[data-label="a:b,c"]:hover',
    '.escaped\\:name::after',
    '.missing:hover, .button:active',
    ':hover > .button',
    ':is(.missing, .button):hover',
  ];
  const matches = new Set([
    '.button:where(*)',
    '.button:where(*):where(*)',
    '[data-label="a:b,c"]:where(*)',
    '.escaped\\:name:where(*)',
    '.missing:where(*), .button:where(*)',
    ':where(*) > .button',
    ':where(*):where(*)',
  ]);
  const rules = selectors.map((selector) => new StyleRule(selector));
  const unrelated = new StyleRule('.unrelated:hover');
  globalThis.document = { styleSheets: [{ cssRules: [...rules, unrelated] }] };
  const root = {
    matches: (selector) => matches.has(selector),
    querySelector: () => null,
  };

  const css = extractCSS(root, {});
  for (const rule of rules) assert.ok(css.includes(rule.cssText), rule.selectorText);
  assert.ok(!css.includes(unrelated.cssText));
});

test('extracts pseudo rules within media queries and respects the media option', () => {
  const rule = new StyleRule('.button:hover::after');
  globalThis.document = { styleSheets: [{ cssRules: [new MediaRule(rule)] }] };
  const root = {
    matches: () => false,
    querySelector: (selector) => (selector === '.button:where(*):where(*)' ? {} : null),
  };

  assert.ok(extractCSS(root, {}).includes(rule.cssText));
  assert.equal(extractCSS(root, { includeMediaQueries: false }), '');
});

test('extracts pseudo rules within layers', () => {
  const rule = new StyleRule('.button:focus-visible');
  globalThis.document = { styleSheets: [{ cssRules: [new LayerRule(rule)] }] };
  const root = {
    matches: (selector) => selector === '.button:where(*)',
    querySelector: () => null,
  };

  assert.ok(extractCSS(root, {}).includes(rule.cssText));
  assert.equal(extractCSS(root, { includeLayerRules: false }), '');
});

test('respects custom property options inside media queries', () => {
  const rule = new StyleRule(':root');
  rule.style = { length: 1, item: () => '--color' };
  globalThis.document = { styleSheets: [{ cssRules: [new MediaRule(rule)] }] };
  const root = { matches: () => true, querySelector: () => null };

  assert.equal(extractCSS(root, {}), '');
  assert.ok(extractCSS(root, { includeCustomProperties: true }).includes(rule.cssText));
});
