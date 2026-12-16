import React, { memo, useEffect, useState } from 'react';
import { AddonPanel, SyntaxHighlighter } from 'storybook/internal/components';
import { useAddonState, useChannel, useParameter, useStorybookApi, useStorybookState } from 'storybook/manager-api';
import { ADDON_ID, EVENTS, PANEL_ID, PARAM_KEY } from '../constants';
import { formatHtml } from '../formatHtml';
import type { CodeUpdatePayload, Parameters } from '../types';

interface PanelProps {
  active?: boolean;
}

interface PanelState {
  code: string;
}

interface FormattedCode {
  source: string | null;
  code: string;
}

const DEFAULT_PARAMETERS: Parameters = {
  highlighter: {
    showLineNumbers: false,
    wrapLines: true,
  },
};

export const Panel = memo(function Panel({ active = false }: PanelProps) {
  const [{ code }, setState] = useAddonState<PanelState>(ADDON_ID, {
    code: '',
  });
  const [formatted, setFormatted] = useState<FormattedCode>({ source: null, code: '' });

  useChannel({
    [EVENTS.CODE_UPDATE]: ({ code: nextCode }: CodeUpdatePayload) => {
      setState((state) => ({ ...state, code: nextCode }));
    },
  });

  // Storybook renders every addon panel (with `active: true` in recent versions) and
  // only hides the unselected ones, so check the selected panel too. Subscribing to
  // the manager state re-renders this component when the selection changes.
  const api = useStorybookApi();
  useStorybookState();
  const isVisible = active && api.getSelectedPanel() === PANEL_ID;

  // Format lazily: only while the panel is visible, and only when the HTML changed.
  useEffect(() => {
    if (!isVisible || formatted.source === code) {
      return undefined;
    }

    let cancelled = false;
    formatHtml(code).then((result) => {
      if (!cancelled) {
        setFormatted({ source: code, code: result });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isVisible, code, formatted.source]);

  const parameters = useParameter<Parameters>(PARAM_KEY, DEFAULT_PARAMETERS);
  const { highlighter: { showLineNumbers = false, wrapLines = true } = {} } = parameters;

  return (
    <AddonPanel active={active}>
      <SyntaxHighlighter
        language="html"
        copyable
        padded
        format={false}
        showLineNumbers={showLineNumbers}
        wrapLongLines={wrapLines}
      >
        {formatted.code}
      </SyntaxHighlighter>
    </AddonPanel>
  );
});
