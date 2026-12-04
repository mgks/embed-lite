import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const dailymotion: EmbedProvider = {
  name: 'Dailymotion',
  match: (url) => isHost(url, 'dailymotion.com'),
  generate: (url, options = {}) => {
    const videoId = url.pathname.split('/video/')[1]?.split(/[/?#&_]/)[0];
    if (!videoId || !/^[A-Za-z0-9]{3,32}$/.test(videoId)) return null;
    const src = `https://www.dailymotion.com/embed/video/${videoId}`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} src="${escapeAttr(src)}" width="100%" height="450" frameborder="0" allowfullscreen allow="autoplay; fullscreen; picture-in-picture" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
