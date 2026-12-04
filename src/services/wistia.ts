import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const wistia: EmbedProvider = {
  name: 'Wistia',
  match: (url) => isHost(url, 'wistia.com', 'wi.st'),
  generate: (url, options = {}) => {
    const mediaId = url.pathname.split('/medias/')[1]?.split(/[/?#]/)[0];
    if (!mediaId || !/^[A-Za-z0-9_-]{4,64}$/.test(mediaId)) return null;
    const src = `https://fast.wistia.net/embed/iframe/${mediaId}`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} src="${escapeAttr(src)}" width="100%" height="450" frameborder="0" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
