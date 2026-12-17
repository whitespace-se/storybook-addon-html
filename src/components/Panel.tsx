import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { AddonPanel, SyntaxHighlighter } from 'storybook/internal/components';
import { useAddonState, useChannel, useParameter, useStorybookApi, useStorybookState } from 'storybook/manager-api';
import { styled } from 'storybook/theming/emotion';
import { ADDON_ID, EVENTS, PANEL_ID, PARAM_KEY } from '../constants';
import { formatHtml } from '../formatHtml';
import type { CodeUpdatePayload, Parameters } from '../types';

interface PanelProps {
  active?: boolean;
}

type ViewMode = 'html' | 'css' | 'combined';

interface PanelState {
  code: string;
  css: string;
  viewMode: ViewMode;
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

function getCombinedCode(html: string, css: string): string {
  if (!css.trim()) return html;
  return `<style>\n${css}</style>\n\n${html}`;
}

const TabBar = styled.div(({ theme }) => ({
  display: 'flex',
  gap: 0,
  borderBottom: '1px solid var(--color-border-muted-default, #e0e0e0)',
  padding: '0 8px',
  backgroundColor: theme.background.content,
  position: 'sticky',
  top: 0,
  zIndex: 1,
  flexShrink: 0,
}));

const tabBaseStyle: React.CSSProperties = {
  padding: '6px 12px',
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  fontSize: '12px',
  fontWeight: 600,
  color: 'var(--color-text-muted-default, #666)',
  borderBottom: '2px solid transparent',
  marginBottom: '-1px',
};

const tabActiveStyleOverrides: React.CSSProperties = {
  color: 'var(--color-text-primary-default, #029cfd)',
  borderBottomColor: 'var(--color-text-primary-default, #029cfd)',
};

export const Panel = memo(function Panel({ active = false }: PanelProps) {
  const [state, setState] = useAddonState<PanelState>(ADDON_ID, {
    code: '',
    css: '',
    viewMode: 'html',
  });
  const [formatted, setFormatted] = useState<FormattedCode>({ source: null, code: '' });

  const { code, css, viewMode } = state;

  useChannel({
    [EVENTS.CODE_UPDATE]: ({ code: nextCode, css: nextCss }: CodeUpdatePayload) => {
      setState((prev) => ({
        ...prev,
        code: nextCode,
        css: nextCss || '',
      }));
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
  const cssEnabled = parameters.css?.enabled === true;
  const activeViewMode = cssEnabled ? viewMode : 'html';

  const setViewMode = useCallback(
    (mode: ViewMode) => {
      setState((prev) => ({ ...prev, viewMode: mode }));
    },
    [setState],
  );

  const formattedHtml = formatted.source === code ? formatted.code : code;

  const displayCode = useMemo(() => {
    switch (activeViewMode) {
      case 'css':
        return css || '/* No CSS extracted */';
      case 'combined':
        return getCombinedCode(formattedHtml, css);
      default:
        return formattedHtml;
    }
  }, [activeViewMode, formattedHtml, css]);

  const language = activeViewMode === 'css' ? 'css' : 'html';
  const lineNumberWidth = `${String(displayCode.split('\n').length).length}.25em`;

  return (
    <AddonPanel active={active}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {cssEnabled && (
          <TabBar>
            {(['html', 'css', 'combined'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setViewMode(tab)}
                style={viewMode === tab ? { ...tabBaseStyle, ...tabActiveStyleOverrides } : tabBaseStyle}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </TabBar>
        )}
        <SyntaxHighlighter
          language={language}
          copyable
          padded
          format={false}
          showLineNumbers={showLineNumbers}
          wrapLongLines={wrapLines}
          lineProps={
            showLineNumbers && wrapLines
              ? { style: { display: 'block', paddingLeft: lineNumberWidth, textIndent: `-${lineNumberWidth}` } }
              : undefined
          }
        >
          {displayCode}
        </SyntaxHighlighter>
      </div>
    </AddonPanel>
  );
});
