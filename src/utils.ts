/**
 * Shared HTML escaping & strict domain boundary helpers (CWE-79 / CWE-20).
 */

const ATTR_TEST_RE = /[&"<>]/;
const ATTR_REPLACE_RE = /[&"<>]/g;
const ATTR_MAP: Record<string, string> = {
  '&': '&amp;',
  '"': '&quot;',
  '<': '&lt;',
  '>': '&gt;',
};

const HTML_TEST_RE = /[&<>"']/;
const HTML_REPLACE_RE = /[&<>"']/g;
const HTML_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#039;',
};

export function escapeAttr(value: string): string {
  const str = String(value);
  return ATTR_TEST_RE.test(str)
    ? str.replace(ATTR_REPLACE_RE, (ch) => ATTR_MAP[ch])
    : str;
}

export function escapeHtml(value: string): string {
  const str = String(value);
  return HTML_TEST_RE.test(str)
    ? str.replace(HTML_REPLACE_RE, (ch) => HTML_MAP[ch])
    : str;
}

/**
 * Strictly checks whether `url.hostname` equals one of `domains` or is a true subdomain (`.domain`).
 * Defeats substring spoofing like `netflix.com` matching `x.com` or `evil-youtube.com` matching `youtube.com`.
 */
export function isHost(url: URL, ...domains: string[]): boolean {
  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  for (let i = 0; i < domains.length; i++) {
    const d = domains[i].toLowerCase();
    if (host === d || host.endsWith('.' + d)) {
      return true;
    }
  }
  return false;
}

/**
 * Standard privacy & CWV attributes appended to third-party iframes.
 */
export const IFRAME_PRIVACY_ATTRS = 'loading="lazy" referrerpolicy="strict-origin-when-cross-origin"';
