import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

/**
 * Renders a raw HTML string so the stories below can exercise the `html`
 * parameters with markup that React itself would never produce (comments,
 * framework-generated attributes and so on).
 */
const RawHtml = ({ markup }: { markup: string }) => (
  <div className="raw-html" dangerouslySetInnerHTML={{ __html: markup }} />
);

const meta: Meta<typeof RawHtml> = {
  title: 'Options/HTML output',
  component: RawHtml,
};

export default meta;
type Story = StoryObj<typeof RawHtml>;

const EMPTY_ATTRIBUTES_MARKUP = `
<form>
  <input type="checkbox" checked>
  <input type="text" readonly value="">
  <select><option selected>One</option><option disabled>Two</option></select>
  <img src="data:," alt="">
  <p title='Contains a="" in the value'>Text with checked="" in it</p>
</form>
`;

export const EmptyAttributes: Story = {
  args: { markup: EMPTY_ATTRIBUTES_MARKUP },
};

export const CollapseEmptyAttributes: Story = {
  args: { markup: EMPTY_ATTRIBUTES_MARKUP },
  parameters: {
    html: {
      collapseEmptyAttributes: true,
    },
  },
};

const FRAMEWORK_ATTRIBUTES_MARKUP = `
<app-card _nghost-ng-c1234="" ng-version="17.0.0">
  <div _ngcontent-ng-c1234="" class="card" data-testid="card">
    <button _ngcontent-ng-c1234="" ng-reflect-label="Save" type="button" data-testid="save">Save</button>
  </div>
</app-card>
`;

export const RemoveAttributesByName: Story = {
  args: { markup: FRAMEWORK_ATTRIBUTES_MARKUP },
  parameters: {
    html: {
      removeAttributes: ['data-testid', 'ng-version'],
    },
  },
};

export const RemoveAttributesByRegExp: Story = {
  args: { markup: FRAMEWORK_ATTRIBUTES_MARKUP },
  parameters: {
    html: {
      removeAttributes: /^(_ngcontent|_nghost|ng-reflect|ng-version)/,
    },
  },
};

export const RemoveAttributesByFunction: Story = {
  args: { markup: FRAMEWORK_ATTRIBUTES_MARKUP },
  parameters: {
    html: {
      removeAttributes: (name: string, value: string, element: Element) =>
        name.startsWith('_ng') || (name === 'data-testid' && element.tagName === 'BUTTON'),
    },
  },
};

export const Comments: Story = {
  args: {
    markup: `
<!-- Instructions: keep this comment -->
<p>Paragraph</p>
<!---->
<!-- remove me -->
`,
  },
};

export const ScriptTags: Story = {
  args: {
    markup: `
<p>Before script</p>
<script>window.__htmlAddonScript = true;</script>
<script type="application/ld+json">{"@type": "Thing"}</script>
<p>After script</p>
`,
  },
};

export const CombinedOptions: Story = {
  args: {
    markup: `
<!--bindings={"ng-reflect-ng-if": "true"}-->
${FRAMEWORK_ATTRIBUTES_MARKUP}
<label _ngcontent-ng-c1234=""><input _ngcontent-ng-c1234="" type="checkbox" checked> Remember me</label>
`,
  },
  parameters: {
    html: {
      removeComments: /^bindings=/,
      removeAttributes: /^(_ngcontent|_nghost|ng-reflect|ng-version)/,
      collapseEmptyAttributes: true,
    },
  },
};
