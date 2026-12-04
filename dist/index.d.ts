import { EmbedOptions, EmbedResult } from './types.js';
/**
 * Iterates through static, zero-dependency URL mappings.
 * Strictly requires `http:` or `https:` URLs, validates exact host domain boundaries,
 * and emits escaped, lazy-loaded, referrer-hardened embed markup.
 */
export declare function embed(urlStr: string, options?: EmbedOptions): EmbedResult | null;
export * from './types.js';
