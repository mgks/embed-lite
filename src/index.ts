import { EmbedOptions, EmbedResult } from './types.js';
import { providers } from './services/index.js';

/**
 * Iterates through static, zero-dependency URL mappings.
 * Strictly requires `http:` or `https:` URLs, validates exact host domain boundaries,
 * and emits escaped, lazy-loaded, referrer-hardened embed markup.
 */
export function embed(urlStr: string, options: EmbedOptions = {}): EmbedResult | null {
  if (typeof urlStr !== 'string' || urlStr.length === 0 || urlStr.length > 8192) {
    return null;
  }

  try {
    const parsedUrl = new URL(urlStr);

    // Security gate: only http:// and https:// URLs may ever be embedded (blocks javascript:, data:, file:, ftp:, ws:)
    if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
      return null;
    }

    for (const provider of providers) {
      if (provider.match(parsedUrl)) {
        const html = provider.generate(parsedUrl, options);
        if (html) {
          return { html };
        }
      }
    }
  } catch {
    return null;
  }

  return null;
}

export * from './types.js';
