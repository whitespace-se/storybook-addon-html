import { useChannel, useEffect } from 'storybook/preview-api';
import type { DecoratorFunction } from 'storybook/internal/types';
import { EVENTS } from './constants';
import type { Parameters } from './types';

const DEFAULT_ROOT_SELECTOR = '#storybook-root, #root';

function queryRoot(canvas: ParentNode | undefined, selector: string) {
  try {
    if (typeof canvas?.querySelector === 'function') {
      const root = canvas.querySelector(selector);
      if (root) {
        return root;
      }
    }

    return document.querySelector(selector);
  } catch (error) {
    // Invalid selector
    console.error(error);
    return null;
  }
}

function getRootElement(canvas: ParentNode | undefined, rootSelector: string | undefined) {
  if (rootSelector && rootSelector !== DEFAULT_ROOT_SELECTOR) {
    const root = queryRoot(canvas, rootSelector);
    if (root) {
      return root;
    }
    // The custom root wasn't rendered (e.g. a story without the wrapping decorator),
    // fall back to the default root instead of showing an error.
  }

  return queryRoot(canvas, DEFAULT_ROOT_SELECTOR);
}

function getCode(canvas: ParentNode | undefined, parameters: Parameters) {
  const root = getRootElement(canvas, parameters.root);
  let code = root ? root.innerHTML : `${parameters.root || DEFAULT_ROOT_SELECTOR} not found.`;
  const { removeEmptyComments, removeComments, transform } = parameters;

  if (removeEmptyComments) {
    code = code.replace(/<!--\s*-->/g, '');
  }

  if (removeComments === true) {
    code = code.replace(/<!--[\S\s]*?-->/g, '');
  } else if (removeComments instanceof RegExp) {
    code = code.replace(/<!--([\S\s]*?)-->/g, (match, commentContent) =>
      removeComments.test(commentContent) ? '' : match,
    );
  }

  if (typeof transform === 'function') {
    try {
      code = transform(code);
    } catch (error) {
      console.error(error);
    }
  }

  return code;
}

export const withHTML: DecoratorFunction = (storyFn, context) => {
  const emit = useChannel({});
  const parameters = (context.parameters?.html as Parameters | undefined) || {};

  useEffect(() => {
    if (parameters.disable) {
      return undefined;
    }

    // Only the raw HTML is sent; formatting with Prettier happens lazily in the
    // manager panel, and only while the panel is open.
    const timer = window.setTimeout(() => {
      const code = getCode(context.canvasElement as ParentNode | undefined, parameters);
      emit(EVENTS.CODE_UPDATE, { code });
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  });

  return storyFn();
};
