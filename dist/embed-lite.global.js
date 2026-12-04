"use strict";
var embedLite = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.ts
  var index_exports = {};
  __export(index_exports, {
    embed: () => embed
  });

  // src/utils.ts
  var ATTR_TEST_RE = /[&"<>]/;
  var ATTR_REPLACE_RE = /[&"<>]/g;
  var ATTR_MAP = {
    "&": "&amp;",
    '"': "&quot;",
    "<": "&lt;",
    ">": "&gt;"
  };
  function escapeAttr(value) {
    const str = String(value);
    return ATTR_TEST_RE.test(str) ? str.replace(ATTR_REPLACE_RE, (ch) => ATTR_MAP[ch]) : str;
  }
  function isHost(url, ...domains) {
    const host = url.hostname.toLowerCase().replace(/\.$/, "");
    for (let i = 0; i < domains.length; i++) {
      const d = domains[i].toLowerCase();
      if (host === d || host.endsWith("." + d)) {
        return true;
      }
    }
    return false;
  }
  var IFRAME_PRIVACY_ATTRS = 'loading="lazy" referrerpolicy="strict-origin-when-cross-origin"';

  // src/services/youtube.ts
  var youtube = {
    name: "YouTube",
    match: (url) => isHost(url, "youtube.com", "youtu.be"),
    generate: (url, options = {}) => {
      let videoId = "";
      let isShort = false;
      if (isHost(url, "youtu.be")) {
        videoId = url.pathname.slice(1).split(/[/?#]/)[0];
      } else if (url.pathname.includes("/shorts/")) {
        videoId = url.pathname.split("/shorts/")[1]?.split(/[/?#]/)[0] || "";
        isShort = true;
      } else {
        videoId = url.searchParams.get("v") || url.pathname.replace(/^\/embed\//, "");
      }
      if (!/^[A-Za-z0-9_-]{6,32}$/.test(videoId)) return null;
      const timeQuery = url.searchParams.get("t");
      let startQuery = "";
      if (timeQuery) {
        const parsedSeconds = parseInt(timeQuery.replace(/\D/g, ""), 10);
        if (Number.isFinite(parsedSeconds) && parsedSeconds > 0) {
          startQuery = `?start=${parsedSeconds}`;
        }
      }
      const embedHost = options.privacyMode ? "www.youtube-nocookie.com" : "www.youtube.com";
      const src = `https://${embedHost}/embed/${videoId}${startQuery}`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      const shortAttr = isShort ? 'data-short="true" ' : "";
      return `<iframe${cx} ${shortAttr}src="${escapeAttr(src)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/vimeo.ts
  var vimeo = {
    name: "Vimeo",
    match: (url) => isHost(url, "vimeo.com"),
    generate: (url, options = {}) => {
      const videoId = url.pathname.slice(1).split("/")[0];
      if (!/^\d+$/.test(videoId)) return null;
      const dntQuery = options.privacyMode ? "?dnt=1" : "";
      const src = `https://player.vimeo.com/video/${videoId}${dntQuery}`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} src="${escapeAttr(src)}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/twitter.ts
  var twitter = {
    name: "Twitter",
    match: (url) => isHost(url, "twitter.com", "x.com") && url.pathname.includes("/status/"),
    generate: (url, options = {}) => {
      const cloned = new URL(url.toString());
      if (cloned.hostname === "x.com" || cloned.hostname === "www.x.com") {
        cloned.hostname = "twitter.com";
      }
      const safeHref = escapeAttr(cloned.href);
      const cx = options.className ? ` ${escapeAttr(options.className)}` : "";
      const dntAttr = options.privacyMode !== false ? ' data-dnt="true"' : "";
      return `
<blockquote class="twitter-tweet${cx}"${dntAttr}>
    <a href="${safeHref}"></a>
  </blockquote>
  <script async src="https://platform.x.com/widgets.js" charset="utf-8"><\/script>`.trim();
    }
  };

  // src/services/spotify.ts
  var spotify = {
    name: "Spotify",
    match: (url) => isHost(url, "open.spotify.com"),
    generate: (url, options = {}) => {
      const path = url.pathname;
      if (!/^\/(track|album|playlist|episode|show)\/[a-zA-Z0-9]+\/?$/.test(path)) return null;
      const src = `https://open.spotify.com/embed${path}`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} style="border-radius:12px" src="${escapeAttr(src)}" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/codepen.ts
  var codepen = {
    name: "CodePen",
    match: (url) => isHost(url, "codepen.io") && url.pathname.includes("/pen/"),
    generate: (url, options = {}) => {
      if (!/^\/[A-Za-z0-9_-]+\/pen\/[A-Za-z0-9_-]+\/?$/.test(url.pathname)) return null;
      const embedUrl = `https://codepen.io${url.pathname.replace("/pen/", "/embed/")}?default-tab=html%2Cresult`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} height="300" style="width: 100%; border: none;" scrolling="no" title="CodePen Embed" src="${escapeAttr(embedUrl)}" frameborder="no" ${IFRAME_PRIVACY_ATTRS} allowtransparency="true" allowfullscreen="true"></iframe>`;
    }
  };

  // src/services/figma.ts
  var figma = {
    name: "Figma",
    match: (url) => isHost(url, "figma.com") && (url.pathname.includes("/file/") || url.pathname.includes("/design/") || url.pathname.includes("/proto/")),
    generate: (url, options = {}) => {
      const embedUrl = `https://www.figma.com/embed?embed_host=docmd&url=${encodeURIComponent(url.toString())}`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} style="border: none;" width="100%" height="450" src="${escapeAttr(embedUrl)}" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/reddit.ts
  var reddit = {
    name: "Reddit",
    match: (url) => isHost(url, "reddit.com") && url.pathname.includes("/comments/"),
    generate: (url, options = {}) => {
      const safeHref = escapeAttr(url.href);
      const cx = options.className ? ` ${escapeAttr(options.className)}` : "";
      return `
<blockquote class="reddit-embed-bq${cx}" data-embed-showedits="false">
    <a href="${safeHref}"></a>
  </blockquote>
  <script async="" src="https://embed.reddit.com/widgets.js" charset="UTF-8"><\/script>`.trim();
    }
  };

  // src/services/soundcloud.ts
  var soundcloud = {
    name: "SoundCloud",
    match: (url) => isHost(url, "soundcloud.com"),
    generate: (url, options = {}) => {
      const embedUrl = `https://w.soundcloud.com/player/?url=${encodeURIComponent(url.toString())}&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} width="100%" height="300" scrolling="no" frameborder="no" allow="autoplay" src="${escapeAttr(embedUrl)}" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/instagram.ts
  var instagram = {
    name: "Instagram",
    match: (url) => isHost(url, "instagram.com") && (url.pathname.includes("/p/") || url.pathname.includes("/reel/")),
    generate: (url, options = {}) => {
      const safeHref = escapeAttr(url.href);
      const cx = options.className ? ` ${escapeAttr(options.className)}` : "";
      return `
<blockquote class="instagram-media${cx}" data-instgrm-permalink="${safeHref}" data-instgrm-version="14" style=" background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:540px; min-width:326px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);">
    <a href="${safeHref}"></a>
  </blockquote>
  <script async src="https://www.instagram.com/embed.js"><\/script>`.trim();
    }
  };

  // src/services/facebook.ts
  var facebook = {
    name: "Facebook",
    match: (url) => isHost(url, "facebook.com") && (url.pathname.includes("/posts/") || url.pathname.includes("/videos/") || url.searchParams.has("v")),
    generate: (url, options = {}) => {
      const isVideo = url.pathname.includes("/videos/") || url.searchParams.has("v");
      const endpoint = isVideo ? "video.php" : "post.php";
      const embedUrl = `https://www.facebook.com/plugins/${endpoint}?href=${encodeURIComponent(url.toString())}&show_text=true`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} src="${escapeAttr(embedUrl)}" width="500" height="400" style="border:none;overflow:hidden;max-width:100%" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/googlemaps.ts
  var googlemaps = {
    name: "Google Maps",
    match: (url) => isHost(url, "google.com") && url.pathname.includes("/maps/embed") && url.searchParams.has("pb"),
    generate: (url, options = {}) => {
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} src="${escapeAttr(url.toString())}" width="100%" height="450" style="border:0;" allowfullscreen="" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/tiktok.ts
  var tiktok = {
    name: "TikTok",
    match: (url) => isHost(url, "tiktok.com") && url.pathname.includes("/video/"),
    generate: (url, options = {}) => {
      const videoId = url.pathname.split("/video/")[1]?.split(/[/?#]/)[0];
      if (!videoId || !/^\d+$/.test(videoId)) return null;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} src="https://www.tiktok.com/embed/v2/${escapeAttr(videoId)}" width="100%" height="700" frameborder="0" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/github.ts
  var github = {
    name: "GitHub Gist",
    match: (url) => isHost(url, "gist.github.com"),
    generate: (url, options = {}) => {
      let path = url.pathname.replace(/\/$/, "");
      if (!path.endsWith(".js")) {
        path += ".js";
      }
      if (!/^\/[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)?\.js$/.test(path)) {
        return null;
      }
      const scriptSrc = `https://gist.github.com${path}`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      const customStyle = `<style>body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, sans-serif !important; } .gist .gist-file { border: 1px solid #e1e4e8 !important; border-radius: 8px !important; } .gist .gist-data { border-bottom: none !important; }</style>`;
      const htmlPayload = `<html><head><base target="_blank">${customStyle}</head><body style="margin:0;padding:0;"><script src="${escapeAttr(scriptSrc)}"><\/script></body></html>`;
      const embedUrl = `data:text/html;charset=utf-8,${encodeURIComponent(htmlPayload)}`;
      return `<iframe${cx} src="${escapeAttr(embedUrl)}" width="100%" height="250" style="border:none;" frameborder="0" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" loading="lazy" allowfullscreen="true"></iframe>`;
    }
  };

  // src/services/linkedin.ts
  var linkedin = {
    name: "LinkedIn",
    match: (url) => isHost(url, "linkedin.com") && (url.pathname.includes("/posts/") || url.pathname.includes("/feed/update/")),
    generate: (url, options = {}) => {
      let urn = "";
      if (url.pathname.includes("/feed/update/urn:li:")) {
        urn = url.pathname.split("/feed/update/")[1]?.split(/[/?#]/)[0] || "";
      } else {
        const match = url.pathname.match(/-(activity|ugcPost|share)-(\d+)/);
        if (match) {
          urn = `urn:li:${match[1]}:${match[2]}`;
        }
      }
      if (!/^urn:li:(?:activity|ugcPost|share):\d+$/.test(urn)) return null;
      const embedUrl = `https://www.linkedin.com/embed/feed/update/${urn}`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} src="${escapeAttr(embedUrl)}" height="450" width="100%" frameborder="0" allowfullscreen="" title="Embedded LinkedIn Post" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/dailymotion.ts
  var dailymotion = {
    name: "Dailymotion",
    match: (url) => isHost(url, "dailymotion.com"),
    generate: (url, options = {}) => {
      const videoId = url.pathname.split("/video/")[1]?.split(/[/?#&_]/)[0];
      if (!videoId || !/^[A-Za-z0-9]{3,32}$/.test(videoId)) return null;
      const src = `https://www.dailymotion.com/embed/video/${videoId}`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} src="${escapeAttr(src)}" width="100%" height="450" frameborder="0" allowfullscreen allow="autoplay; fullscreen; picture-in-picture" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/bilibili.ts
  var bilibili = {
    name: "Bilibili",
    match: (url) => isHost(url, "bilibili.com"),
    generate: (url, options = {}) => {
      const bvid = url.pathname.split("/video/")[1]?.split(/[/?#]/)[0];
      if (!bvid || !/^BV[A-Za-z0-9]{6,20}$/.test(bvid)) return null;
      const src = `https://player.bilibili.com/player.html?bvid=${bvid}&high_quality=1`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} src="${escapeAttr(src)}" width="100%" height="450" frameborder="0" allowfullscreen scrolling="no" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/loom.ts
  var loom = {
    name: "Loom",
    match: (url) => isHost(url, "loom.com"),
    generate: (url, options = {}) => {
      const videoId = url.pathname.split("/share/")[1]?.split(/[/?#]/)[0];
      if (!videoId || !/^[A-Za-z0-9_-]{4,64}$/.test(videoId)) return null;
      const src = `https://www.loom.com/embed/${videoId}`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} src="${escapeAttr(src)}" width="100%" height="450" frameborder="0" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/applemusic.ts
  var applemusic = {
    name: "Apple Music",
    match: (url) => isHost(url, "music.apple.com"),
    generate: (url, options = {}) => {
      if (!/^\/[a-zA-Z0-9/_.-]+$/.test(url.pathname)) return null;
      const src = `https://embed.music.apple.com${url.pathname}`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} src="${escapeAttr(src)}" width="100%" height="175" frameborder="0" allow="autoplay *; encrypted-media *;" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/giphy.ts
  var giphy = {
    name: "Giphy",
    match: (url) => isHost(url, "giphy.com"),
    generate: (url, options = {}) => {
      let gifId;
      if (url.pathname.includes("/embed/")) {
        gifId = url.pathname.split("/embed/")[1]?.split(/[/?#]/)[0];
      } else {
        const segment = url.pathname.split("/gifs/")[1]?.split(/[/?#]/)[0];
        gifId = segment?.split("-").pop();
      }
      if (!gifId || !/^[A-Za-z0-9]{3,64}$/.test(gifId)) return null;
      const src = `https://giphy.com/embed/${gifId}`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} src="${escapeAttr(src)}" width="480" height="360" frameborder="0" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/streamable.ts
  var streamable = {
    name: "Streamable",
    match: (url) => isHost(url, "streamable.com"),
    generate: (url, options = {}) => {
      const videoId = url.pathname.slice(1).split(/[/?#]/)[0];
      if (!videoId || !/^[A-Za-z0-9_-]{2,32}$/.test(videoId)) return null;
      const src = `https://streamable.com/e/${videoId}`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} src="${escapeAttr(src)}" width="100%" height="450" frameborder="0" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/wistia.ts
  var wistia = {
    name: "Wistia",
    match: (url) => isHost(url, "wistia.com", "wi.st"),
    generate: (url, options = {}) => {
      const mediaId = url.pathname.split("/medias/")[1]?.split(/[/?#]/)[0];
      if (!mediaId || !/^[A-Za-z0-9_-]{4,64}$/.test(mediaId)) return null;
      const src = `https://fast.wistia.net/embed/iframe/${mediaId}`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} src="${escapeAttr(src)}" width="100%" height="450" frameborder="0" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/googledrive.ts
  var googledrive = {
    name: "Google Drive",
    match: (url) => isHost(url, "drive.google.com") && url.pathname.includes("/file/d/"),
    generate: (url, options = {}) => {
      const fileId = url.pathname.split("/file/d/")[1]?.split(/[/?#]/)[0];
      if (!fileId || !/^[A-Za-z0-9_-]{4,128}$/.test(fileId)) return null;
      const src = `https://drive.google.com/file/d/${fileId}/preview`;
      const cx = options.className ? ` class="${escapeAttr(options.className)}"` : "";
      return `<iframe${cx} src="${escapeAttr(src)}" width="100%" height="450" frameborder="0" allowfullscreen ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  };

  // src/services/index.ts
  var providers = [
    youtube,
    vimeo,
    dailymotion,
    bilibili,
    twitter,
    spotify,
    applemusic,
    soundcloud,
    codepen,
    figma,
    reddit,
    instagram,
    facebook,
    giphy,
    tiktok,
    streamable,
    github,
    linkedin,
    loom,
    wistia,
    googledrive,
    googlemaps
  ];

  // src/index.ts
  function embed(urlStr, options = {}) {
    if (typeof urlStr !== "string" || urlStr.length === 0 || urlStr.length > 8192) {
      return null;
    }
    try {
      const parsedUrl = new URL(urlStr);
      if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
        return null;
      }
      for (const provider of providers) {
        if (provider.match(parsedUrl)) {
          const html = provider.generate(parsedUrl, options);
          if (html) {
            return { html };
          }
        }
      }
    } catch {
      return null;
    }
    return null;
  }
  return __toCommonJS(index_exports);
})();
