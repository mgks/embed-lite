import { escapeAttr, isHost, IFRAME_PRIVACY_ATTRS } from '../utils.js';
export const youtube = {
    name: 'YouTube',
    match: (url) => isHost(url, 'youtube.com', 'youtu.be'),
    generate: (url, options = {}) => {
        let videoId = '';
        let isShort = false;
        if (isHost(url, 'youtu.be')) {
            videoId = url.pathname.slice(1).split(/[/?#]/)[0];
        }
        else if (url.pathname.includes('/shorts/')) {
            videoId = url.pathname.split('/shorts/')[1]?.split(/[/?#]/)[0] || '';
            isShort = true;
        }
        else {
            videoId = url.searchParams.get('v') || url.pathname.replace(/^\/embed\//, '');
        }
        // Strict allowlist: YouTube IDs are only [A-Za-z0-9_-]{6,}
        if (!/^[A-Za-z0-9_-]{6,32}$/.test(videoId))
            return null;
        const timeQuery = url.searchParams.get('t');
        let startQuery = '';
        if (timeQuery) {
            const parsedSeconds = parseInt(timeQuery.replace(/\D/g, ''), 10);
            if (Number.isFinite(parsedSeconds) && parsedSeconds > 0) {
                startQuery = `?start=${parsedSeconds}`;
            }
        }
        const embedHost = options.privacyMode ? 'www.youtube-nocookie.com' : 'www.youtube.com';
        const src = `https://${embedHost}/embed/${videoId}${startQuery}`;
        const cx = options.className ? ` class="${escapeAttr(options.className)}"` : '';
        const shortAttr = isShort ? 'data-short="true" ' : '';
        return `<iframe${cx} ${shortAttr}src="${escapeAttr(src)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    },
};
