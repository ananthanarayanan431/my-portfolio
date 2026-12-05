const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/** Escape HTML, then turn `backtick spans` into <code> elements. Safe for set:html. */
export function inlineCodeToHtml(text: string): string {
  const escaped = text.replace(/[&<>"']/g, (ch) => ESCAPES[ch]);
  return escaped.replace(/`([^`]+)`/g, '<code>$1</code>');
}
