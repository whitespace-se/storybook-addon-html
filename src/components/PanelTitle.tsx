import React from 'react';
import { useParameter } from 'storybook/manager-api';
import { PARAM_KEY } from '../constants';
import type { Parameters } from '../types';

const DEFAULT_PANEL_TITLE = 'HTML';

export function PanelTitle() {
  const { panelTitle } = useParameter<Parameters>(PARAM_KEY, {});

  return <>{panelTitle || DEFAULT_PANEL_TITLE}</>;
}
