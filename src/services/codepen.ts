import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const codepen: EmbedProvider = {
  name: 'CodePen',
  match: (url) => isHost(url, 'codepen.io') && url.pathname.includes('/pen/'),
  generate: (url, options = {}) => {
    if (!/^\/[A-Za-z0-9_-]+\/pen\/[A-Za-z0-9_-]+\/?$/.test(url.pathname)) return null;
    const embedUrl = `https://codepen.io${url.pathname.replace('/pen/', '/embed/')}?default-tab=html%2Cresult`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} height="300" style="width: 100%; border: none;" scrolling="no" title="CodePen Embed" src="${escapeAttr(embedUrl)}" frameborder="no" ${IFRAME_PRIVACY_ATTRS} allowtransparency="true" allowfullscreen="true"></iframe>`;
  },
};
