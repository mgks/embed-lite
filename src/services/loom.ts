import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const loom: EmbedProvider = {
  name: 'Loom',
  match: (url) => isHost(url, 'loom.com'),
  generate: (url, options = {}) => {
    const videoId = url.pathname.split('/share/')[1]?.split(/[/?#]/)[0];
    if (!videoId || !/^[A-Za-z0-9_-]{4,64}$/.test(videoId)) return null;
    const src = `https://www.loom.com/embed/${videoId}`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} src="${escapeAttr(src)}" width="100%" height="450" frameborder="0" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
