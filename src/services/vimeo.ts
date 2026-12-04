import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const vimeo: EmbedProvider = {
  name: 'Vimeo',
  match: (url) => isHost(url, 'vimeo.com'),
  generate: (url, options = {}) => {
    const videoId = url.pathname.slice(1).split('/')[0];
    if (!/^\d+$/.test(videoId)) return null;

    const dntQuery = options.privacyMode ? '?dnt=1' : '';
    const src = `https://player.vimeo.com/video/${videoId}${dntQuery}`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} src="${escapeAttr(src)}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
