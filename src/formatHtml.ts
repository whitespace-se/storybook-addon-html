type Prettier = {
  format: typeof import('prettier/standalone').format;
  htmlPlugin: typeof import('prettier/plugins/html');
};

type CssPrettier = {
  format: typeof import('prettier/standalone').format;
  cssPlugin: typeof import('prettier/plugins/postcss');
};

let prettierPromise: Promise<Prettier> | undefined;
let cssPrettierPromise: Promise<CssPrettier> | undefined;

// Prettier is loaded on first use only, so it's never downloaded or parsed
// unless the HTML panel is actually opened.
function loadPrettier() {
  prettierPromise ??= Promise.all([import('prettier/standalone'), import('prettier/plugins/html')]).then(
    ([standalone, htmlPlugin]) => ({
      format: standalone.format,
      htmlPlugin: htmlPlugin.default ?? htmlPlugin,
    }),
  );

  return prettierPromise;
}

function loadCssPrettier() {
  cssPrettierPromise ??= Promise.all([import('prettier/standalone'), import('prettier/plugins/postcss')]).then(
    ([standalone, cssPlugin]) => ({
      format: standalone.format,
      cssPlugin: cssPlugin.default ?? cssPlugin,
    }),
  );

  return cssPrettierPromise;
}

export async function formatHtml(code: string) {
  if (!code.trim()) {
    return code;
  }

  try {
    const { format, htmlPlugin } = await loadPrettier();
    return await format(code, {
      parser: 'html',
      plugins: [htmlPlugin],
      htmlWhitespaceSensitivity: 'ignore',
    });
  } catch (error) {
    console.error('Failed to format HTML with Prettier', error);
    return code;
  }
}

export async function formatCss(code: string) {
  if (!code.trim()) {
    return '';
  }

  try {
    const { format, cssPlugin } = await loadCssPrettier();
    return await format(code, {
      parser: 'css',
      plugins: [cssPlugin],
    });
  } catch (error) {
    console.error('Failed to format CSS with Prettier', error);
    return code;
  }
}
