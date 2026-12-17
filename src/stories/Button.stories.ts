import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from './Button';
import { expect, fn, waitFor } from 'storybook/test';
import { addons } from 'storybook/preview-api';
import { FORCE_RE_RENDER } from 'storybook/internal/core-events';
import { EVENTS } from '../constants';
import type { CodeUpdatePayload } from '../types';

// More on how to set up stories at: https://storybook.js.org/docs/react/writing-stories/introduction#default-export
const meta: Meta<typeof Button> = {
  title: 'Example/Button',
  component: Button,
  // More on argTypes: https://storybook.js.org/docs/react/api/argtypes
  argTypes: {
    backgroundColor: { control: 'color' },
  },
  args: {
    onClick: fn(),
  },
  tags: ['autodocs'],
  parameters: {
    html: {
      highlighter: {
        showLineNumbers: true,
        wrapLines: true,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// More on component templates: https://storybook.js.org/docs/react/writing-stories/introduction#using-args
export const Primary: Story = {
  // More on args: https://storybook.js.org/docs/react/writing-stories/args
  args: {
    primary: true,
    label: 'Button',
  },
};

export const WithExtractedCSS: Story = {
  args: {
    primary: true,
    label: 'Button with extracted CSS',
    className: 'storybook-button--with-icon',
  },
  parameters: {
    html: {
      css: {
        enabled: true,
      },
    },
  },
  play: async () => {
    const channel = addons.getChannel();
    let css: string | undefined;
    const onCodeUpdate = (payload: CodeUpdatePayload) => {
      css = payload.css;
    };
    channel.on(EVENTS.CODE_UPDATE, onCodeUpdate);
    try {
      channel.emit(FORCE_RE_RENDER);
      await waitFor(() => {
        expect(css).toContain('.storybook-button--primary:hover');
        expect(css).toContain('.storybook-button:focus-visible');
        expect(css).toContain('.storybook-button--with-icon::before');
      });
    } finally {
      channel.off(EVENTS.CODE_UPDATE, onCodeUpdate);
    }
  },
};

export const Secondary: Story = {
  args: {
    label: 'Button',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    label: 'Button',
  },
};

export const Small: Story = {
  args: {
    size: 'small',
    label: 'Button',
  },
};

export const CustomPanelTitle: Story = {
  args: {
    label: 'Button',
  },
  parameters: {
    html: {
      panelTitle: 'Markup',
    },
  },
};
