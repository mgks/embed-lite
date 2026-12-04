import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const figma: EmbedProvider = {
  name: 'Figma',
  match: (url) =>
    isHost(url, 'figma.com') &&
    (url.pathname.includes('/file/') || url.pathname.includes('/design/') || url.pathname.includes('/proto/')),
  generate: (url, options = {}) => {
    const embedUrl = `https://www.figma.com/embed?embed_host=docmd&url=${encodeURIComponent(url.toString())}`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} style="border: none;" width="100%" height="450" src="${escapeAttr(embedUrl)}" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
