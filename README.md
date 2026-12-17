<div align="center">

  <h1>embed-lite</h1>

  <p>
    <b>Zero-dependency static URL-to-HTML embed parser for Markdown engines and browsers.</b><br/>
    Converts media and social URLs into clean, privacy-friendly embed markup with zero network calls.
  </p>

  <p>
    <a href="https://www.npmjs.com/package/embed-lite"><img src="https://img.shields.io/npm/v/embed-lite.svg?style=flat-square&color=CB3837" alt="npm version"></a>
    <a href="https://www.npmjs.com/package/embed-lite?activeTab=versions"><img src="https://img.shields.io/npm/dm/embed-lite.svg?style=flat-square&color=38bd24" alt="monthly downloads"></a>
    <a href="https://github.com/mgks/embed-lite"><img src="https://img.shields.io/github/stars/mgks/embed-lite?style=flat-square&logo=github" alt="GitHub stars"></a>
    <a href="https://github.com/mgks/embed-lite/blob/main/LICENSE"><img src="https://img.shields.io/github/license/mgks/embed-lite.svg?style=flat-square&color=A31F34" alt="MIT licence"></a>
  </p>

  <p><b>
    <a href="https://docs.docmd.io/embed-lite/">Documentation</a> &nbsp;•&nbsp;
    <a href="https://embed.mgks.dev">Web App</a> &nbsp;•&nbsp;
    <a href="https://www.npmjs.com/package/embed-lite">npm</a> &nbsp;•&nbsp;
    <a href="https://github.com/mgks/embed-lite/issues">Issues</a>
  </b></p>

</div>

## Install

```bash
npm install embed-lite
```

## Quick Start

```ts
import { embed } from 'embed-lite';

const result = embed('https://youtube.com/watch?v=dQw4w9WgXcQ', {
  className: 'media-embed'
});

if (result) {
  console.log(result.html);
}
```

## Capabilities

* **Zero network requests:** Resolves embed URLs statically without slow third-party `oEmbed` API lookups.
* **Privacy-friendly defaults:** Uses cookie-free embed domains where supported and emits clean HTML strings.
* **Universal runtime:** Works in Node.js, static site generators, and directly in browsers via ESM or CDN bundles.
* **Zero dependencies:** Written in TypeScript with a minimal footprint for build pipelines and client apps.

**[Read the full embed-lite documentation →](https://docs.docmd.io/embed-lite/)**

## Ecosystem

`embed-lite` is an independent library maintained within the [docmd](https://github.com/docmd-io/docmd) ecosystem.

## Licence

MIT Licence. See [LICENSE](https://github.com/mgks/embed-lite/blob/main/LICENSE) for details.