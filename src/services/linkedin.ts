import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const linkedin: EmbedProvider = {
  name: 'LinkedIn',
  match: (url) => isHost(url, 'linkedin.com') && (url.pathname.includes('/posts/') || url.pathname.includes('/feed/update/')),
  generate: (url, options = {}) => {
    let urn = '';

    if (url.pathname.includes('/feed/update/urn:li:')) {
      urn = url.pathname.split('/feed/update/')[1]?.split(/[/?#]/)[0] || '';
    } else {
      const match = url.pathname.match(/-(activity|ugcPost|share)-(\d+)/);
      if (match) {
        urn = `urn:li:${match[1]}:${match[2]}`;
      }
    }

    if (!/^urn:li:(?:activity|ugcPost|share):\d+$/.test(urn)) return null;

    const embedUrl = `https://www.linkedin.com/embed/feed/update/${urn}`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} src="${escapeAttr(embedUrl)}" height="450" width="100%" frameborder="0" allowfullscreen="" title="Embedded LinkedIn Post" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
