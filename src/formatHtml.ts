type Prettier = {
  format: typeof import('prettier/standalone').format;
  htmlPlugin: typeof import('prettier/plugins/html');
};

let prettierPromise: Promise<Prettier> | undefined;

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
