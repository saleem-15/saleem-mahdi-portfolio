const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);
}

/**
 * One Latin/code token: a bracketed list like `[i-1, i, i+1]`, a dotted or
 * parenthesised identifier like `droppable()` / `HomeController.fetchPosts`,
 * an `async*` stream marker, or a plain Latin word / version number.
 */
const LATIN_TOKEN =
  /\[[^\]\n]*\]|[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z0-9_]+)*(?:\([^()\n]*\))?\*?|[A-Za-z]+(?:[-/][A-Za-z0-9]+)+|\d+(?:\.\d+)+/g;

function isCodeLike(token: string): boolean {
  return /[_.()[\]*]/.test(token) || (/[A-Z]/.test(token.slice(1)) && /[a-z]/.test(token));
}

/**
 * Render plain i18n prose as safe HTML, wrapping every inline Latin/code
 * token in `<bdi dir="ltr">` so mixed-direction text keeps LTR order inside
 * Arabic paragraphs (e.g. `droppable()` must not become `()droppable`).
 * Tokenising happens on the raw text and each piece is escaped separately,
 * so entities can never be split.
 */
export function richHtml(text: string): string {
  let html = '';
  let lastIndex = 0;
  for (const match of text.matchAll(LATIN_TOKEN)) {
    const index = match.index;
    const token = match[0];
    html += escapeHtml(text.slice(lastIndex, index));
    const cls = isCodeLike(token) ? ' class="bdi-code mono"' : '';
    html += `<bdi dir="ltr"${cls}>${escapeHtml(token)}</bdi>`;
    lastIndex = index + token.length;
  }
  html += escapeHtml(text.slice(lastIndex));
  return html;
}
