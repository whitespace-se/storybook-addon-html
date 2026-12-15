import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Example/Root',
  component: Button,
  args: {
    label: 'Button',
  },
  parameters: {
    html: {
      // Only show the HTML inside the wrapper, not the decorator markup around it
      root: '#story-wrapper',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const WithDecorator: Story = {
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', border: '1px dashed #ccc' }} className="decorator-markup">
        <div id="story-wrapper">
          <Story />
        </div>
      </div>
    ),
  ],
};

// This story has no `#story-wrapper`, so the panel falls back to the default root
export const WithoutDecorator: Story = {};
