import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const bilibili: EmbedProvider = {
  name: 'Bilibili',
  match: (url) => isHost(url, 'bilibili.com'),
  generate: (url, options = {}) => {
    const bvid = url.pathname.split('/video/')[1]?.split(/[/?#]/)[0];
    if (!bvid || !/^BV[A-Za-z0-9]{6,20}$/.test(bvid)) return null;
    const src = `https://player.bilibili.com/player.html?bvid=${bvid}&high_quality=1`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} src="${escapeAttr(src)}" width="100%" height="450" frameborder="0" allowfullscreen scrolling="no" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
