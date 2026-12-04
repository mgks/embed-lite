import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost } from '../utils.js';

export const reddit: EmbedProvider = {
  name: 'Reddit',
  match: (url) => isHost(url, 'reddit.com') && url.pathname.includes('/comments/'),
  generate: (url, options = {}) => {
    const safeHref = escapeAttr(url.href);
    const cx = options.className ? ` ${escapeAttr(options.className)}` : '';

    return `
<blockquote class="reddit-embed-bq${cx}" data-embed-showedits="false">
    <a href="${safeHref}"></a>
  </blockquote>
  <script async="" src="https://embed.reddit.com/widgets.js" charset="UTF-8"></script>`.trim();
  },
};
