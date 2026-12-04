import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const streamable: EmbedProvider = {
  name: 'Streamable',
  match: (url) => isHost(url, 'streamable.com'),
  generate: (url, options = {}) => {
    const videoId = url.pathname.slice(1).split(/[/?#]/)[0];
    if (!videoId || !/^[A-Za-z0-9_-]{2,32}$/.test(videoId)) return null;
    const src = `https://streamable.com/e/${videoId}`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} src="${escapeAttr(src)}" width="100%" height="450" frameborder="0" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
