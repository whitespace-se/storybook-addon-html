import { useChannel, useEffect } from 'storybook/preview-api';
import type { DecoratorFunction } from 'storybook/internal/types';
import { EVENTS } from './constants';
import { extractCSS } from './css-extractor';
import { formatCss } from './formatHtml';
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

function shouldRemoveAttribute(
  removeAttributes: NonNullable<Parameters['removeAttributes']>,
  attribute: Attr,
  element: Element,
) {
  if (Array.isArray(removeAttributes)) {
    const name = attribute.name.toLowerCase();
    return removeAttributes.some((candidate) => candidate.toLowerCase() === name);
  }

  if (removeAttributes instanceof RegExp) {
    // Reset in case the RegExp has the global or sticky flag
    removeAttributes.lastIndex = 0;
    return removeAttributes.test(attribute.name);
  }

  if (typeof removeAttributes === 'function') {
    return removeAttributes(attribute.name, attribute.value, element);
  }

  return false;
}

function getDescendantElements(parent: ParentNode): Element[] {
  return Array.from(parent.querySelectorAll('*')).flatMap((element) =>
    // innerHTML also serializes <template> contents, which querySelectorAll skips
    element instanceof HTMLTemplateElement ? [element, ...getDescendantElements(element.content)] : [element],
  );
}

/**
 * Serializes the root element's children after applying attribute options.
 *
 * Works on a copy of the root imported into an inert document, so the
 * rendered story is never modified and no scripts or custom element
 * constructors are run.
 */
function getProcessedHTML(root: Element, parameters: Parameters) {
  const { removeAttributes, collapseEmptyAttributes } = parameters;
  const inertDocument = document.implementation.createHTMLDocument('');
  const clone = inertDocument.importNode(root, true);
  // A unique placeholder value lets us find empty attributes in the
  // serialized output without touching text or other attribute values
  // that happen to contain `=""`.
  const emptyValuePlaceholder = `storybook-addon-html-empty-${Math.random().toString(36).slice(2)}`;
  let hasEmptyAttributes = false;

  for (const element of getDescendantElements(clone)) {
    for (const attribute of Array.from(element.attributes)) {
      if (removeAttributes) {
        try {
          if (shouldRemoveAttribute(removeAttributes, attribute, element)) {
            element.removeAttributeNode(attribute);
            continue;
          }
        } catch (error) {
          console.error(error);
        }
      }

      if (collapseEmptyAttributes && attribute.value === '') {
        attribute.value = emptyValuePlaceholder;
        hasEmptyAttributes = true;
      }
    }
  }

  const code = clone.innerHTML;

  return hasEmptyAttributes ? code.split(`="${emptyValuePlaceholder}"`).join('') : code;
}

function getCode(canvas: ParentNode | undefined, parameters: Parameters) {
  const root = getRootElement(canvas, parameters.root);
  const { removeEmptyComments, removeComments, removeAttributes, collapseEmptyAttributes, transform } = parameters;
  let code: string;

  if (!root) {
    code = `${parameters.root || DEFAULT_ROOT_SELECTOR} not found.`;
  } else if (removeAttributes || collapseEmptyAttributes) {
    code = getProcessedHTML(root, parameters);
  } else {
    code = root.innerHTML;
  }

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
    const timer = window.setTimeout(async () => {
      const code = getCode(context.canvasElement as ParentNode | undefined, parameters);

      let css = '';
      if (parameters.css?.enabled) {
        const rootSelector = parameters.root || DEFAULT_ROOT_SELECTOR;
        const root = getRootElement(context.canvasElement as ParentNode | undefined, rootSelector);
        if (root) {
          css = await formatCss(extractCSS(root, parameters.css));
        }
      }

      emit(EVENTS.CODE_UPDATE, { code, css, options: parameters });
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  });

  return storyFn();
};
