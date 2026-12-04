import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const tiktok: EmbedProvider = {
  name: 'TikTok',
  match: (url) => isHost(url, 'tiktok.com') && url.pathname.includes('/video/'),
  generate: (url, options = {}) => {
    const videoId = url.pathname.split('/video/')[1]?.split(/[/?#]/)[0];
    if (!videoId || !/^\d+$/.test(videoId)) return null;

    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} src="https://www.tiktok.com/embed/v2/${escapeAttr(videoId)}" width="100%" height="700" frameborder="0" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
