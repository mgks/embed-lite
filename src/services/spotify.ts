import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const spotify: EmbedProvider = {
  name: 'Spotify',
  match: (url) => isHost(url, 'open.spotify.com'),
  generate: (url, options = {}) => {
    const path = url.pathname;
    if (!/^\/(track|album|playlist|episode|show)\/[a-zA-Z0-9]+\/?$/.test(path)) return null;

    const src = `https://open.spotify.com/embed${path}`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} style="border-radius:12px" src="${escapeAttr(src)}" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
