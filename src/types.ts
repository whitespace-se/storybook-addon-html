export type RemoveAttributePredicate = (name: string, value: string, element: Element) => boolean;

export interface CSSParameters {
  enabled?: boolean;
  includeCustomProperties?: boolean;
  includeMediaQueries?: boolean;
  includeFontFace?: boolean;
  includeKeyframes?: boolean;
  includeLayerRules?: boolean;
  scoping?: string | false;
  transform?: (css: string) => string;
}

export interface Parameters {
  disable?: boolean;
  panelTitle?: string;
  highlighter?: {
    showLineNumbers?: boolean;
    wrapLines?: boolean;
  };
  root?: string;
  removeEmptyComments?: boolean;
  removeComments?: boolean | RegExp;
  /**
   * Remove attributes from the output. Pass a list of attribute names, a
   * RegExp tested against each attribute name, or a function that returns
   * `true` for attributes that should be removed.
   */
  removeAttributes?: string[] | RegExp | RemoveAttributePredicate;
  /**
   * Render attributes with an empty value as bare attributes, e.g.
   * `checked` instead of `checked=""`.
   */
  collapseEmptyAttributes?: boolean;
  transform?: (code: string) => string;
  css?: CSSParameters;
}

export interface CodeUpdatePayload {
  /** Raw (unformatted) HTML, after comment removal and `transform` have been applied. */
  code: string;
  css: string;
  options: Parameters;
}
