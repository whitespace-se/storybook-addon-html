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
  transform?: (code: string) => string;
}

export interface CodeUpdatePayload {
  code: string;
  options: Parameters;
}
