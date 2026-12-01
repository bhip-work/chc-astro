/** One SVG child element, e.g. `{ tag: "path", attrs: { d: "M0 0h24" } }`. */
export interface SvgElement {
  tag: string;
  attrs: Record<string, string>;
}

/**
 * Turns simple SVG markup (self-closing `<path />`, `<circle />`, `<rect />` …) into element data,
 * so components can render real elements instead of `set:html`. Visual editors such as Stacki
 * convert templates to JSX and cannot read raw HTML strings.
 */
export function parseSvg(markup: string): SvgElement[] {
  return [...markup.matchAll(/<([a-zA-Z]+)\s*([^>]*?)\s*\/>/g)].map(([, tag, attrText]) => ({
    tag,
    attrs: Object.fromEntries([...attrText.matchAll(/([a-zA-Z:-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value])),
  }));
}
