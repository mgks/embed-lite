import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const soundcloud: EmbedProvider = {
  name: 'SoundCloud',
  match: (url) => isHost(url, 'soundcloud.com'),
  generate: (url, options = {}) => {
    const embedUrl = `https://w.soundcloud.com/player/?url=${encodeURIComponent(url.toString())}&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} width="100%" height="300" scrolling="no" frameborder="no" allow="autoplay" src="${escapeAttr(embedUrl)}" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
