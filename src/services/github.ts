import { EmbedProvider } from '../types.js';
import { escapeAttr, isHost } from '../utils.js';

export const github: EmbedProvider = {
  name: 'GitHub Gist',
  match: (url) => isHost(url, 'gist.github.com'),
  generate: (url, options = {}) => {
    let path = url.pathname.replace(/\/$/, '');
    if (!path.endsWith('.js')) {
      path += '.js';
    }
    if (!/^\/[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)?\.js$/.test(path)) {
      return null;
    }

    const scriptSrc = `https://gist.github.com${path}`;
    const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';

    const customStyle = `<style>body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, sans-serif !important; } .gist .gist-file { border: 1px solid #e1e4e8 !important; border-radius: 8px !important; } .gist .gist-data { border-bottom: none !important; }</style>`;
    const htmlPayload = `<html><head><base target="_blank">${customStyle}</head><body style="margin:0;padding:0;"><script src="${escapeAttr(scriptSrc)}"></script></body></html>`;
    const embedUrl = `data:text/html;charset=utf-8,${encodeURIComponent(htmlPayload)}`;

    return `<iframe${cx} src="${escapeAttr(embedUrl)}" width="100%" height="250" style="border:none;" frameborder="0" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" loading="lazy" allowfullscreen="true"></iframe>`;
  },
};
