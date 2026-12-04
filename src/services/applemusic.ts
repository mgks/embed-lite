import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const applemusic: EmbedProvider = {
  name: 'Apple Music',
  match: (url) => isHost(url, 'music.apple.com'),
  generate: (url, options = {}) => {
    if (!/^\/[a-zA-Z0-9/_.-]+$/.test(url.pathname)) return null;
    const src = `https://embed.music.apple.com${url.pathname}`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} src="${escapeAttr(src)}" width="100%" height="175" frameborder="0" allow="autoplay *; encrypted-media *;" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
