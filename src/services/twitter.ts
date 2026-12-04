import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost } from '../utils.js';

export const twitter: EmbedProvider = {
  name: 'Twitter',
  match: (url) => isHost(url, 'twitter.com', 'x.com') && url.pathname.includes('/status/'),
  generate: (url, options = {}) => {
    const cloned = new URL(url.toString());
    if (cloned.hostname === 'x.com' || cloned.hostname === 'www.x.com') {
      cloned.hostname = 'twitter.com';
    }
    const safeHref = escapeAttr(cloned.href);
    const cx = options.className ? ` ${escapeAttr(options.className)}` : '';
    const dntAttr = options.privacyMode !== false ? ' data-dnt="true"' : '';
    return `
<blockquote class="twitter-tweet${cx}"${dntAttr}>
    <a href="${safeHref}"></a>
  </blockquote>
  <script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>`.trim();
  },
};
