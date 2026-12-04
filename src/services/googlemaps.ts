import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const googlemaps: EmbedProvider = {
  name: 'Google Maps',
  match: (url) => isHost(url, 'google.com') && url.pathname.includes('/maps/embed') && url.searchParams.has('pb'),
  generate: (url, options = {}) => {
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} src="${escapeAttr(url.toString())}" width="100%" height="450" style="border:0;" allowfullscreen="" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
