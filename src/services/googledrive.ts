import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';

export const googledrive: EmbedProvider = {
  name: 'Google Drive',
  match: (url) => isHost(url, 'drive.google.com') && url.pathname.includes('/file/d/'),
  generate: (url, options = {}) => {
    const fileId = url.pathname.split('/file/d/')[1]?.split(/[/?#]/)[0];
    if (!fileId || !/^[A-Za-z0-9_-]{4,128}$/.test(fileId)) return null;
    const src = `https://drive.google.com/file/d/${fileId}/preview`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
    return `<iframe${cx} src="${escapeAttr(src)}" width="100%" height="450" frameborder="0" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
  },
};
