import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const giphy: EmbedProvider = {
  name: 'Giphy',
  match: (url) => isHost(url, 'giphy.com'),
  generate: (url, options = {}) => {
    let gifId: string | undefined;
    if (url.pathname.includes('/embed/')) {
      gifId = url.pathname.split('/embed/')[1]?.split(/[/?#]/)[0];
    } else {
      const segment = url.pathname.split('/gifs/')[1]?.split(/[/?#]/)[0];
      gifId = segment?.split('-').pop();
    }
    if (!gifId || !/^[A-Za-z0-9]{3,64}$/.test(gifId)) return null;
    const src = `https://giphy.com/embed/${gifId}`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} src="${escapeAttr(src)}" width="480" height="360" frameborder="0" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
