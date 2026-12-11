// Full preview render (H.264, 1080p30). Usage: node render.mjs [out.mp4]
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import path from 'node:path';
const out = process.argv[2] || path.resolve('../preview/AIPOWER_TaxHealth_preview.mp4');
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('../assets') });
const composition = await selectComposition({ serveUrl, id: 'Main', browserExecutable });
let last = -1;
await renderMedia({ serveUrl, composition, codec: 'h264', crf: 18, outputLocation: out, browserExecutable, concurrency: 4,
  onProgress: ({ progress }) => { const p = Math.floor(progress * 20); if (p !== last) { last = p; console.log(`${p * 5}%`); } } });
console.log('done', out);
