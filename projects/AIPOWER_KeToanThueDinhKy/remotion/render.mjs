// Renders the preview from timeline/timeline.json. Usage:
//   node remotion/render.mjs out.mp4            full film
//   RANGE=100-200 node remotion/render.mjs part.mp4   frames 100..200 only
//   node remotion/render.mjs --stills 30,120 dir   PNG stills at those frames
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.join(ROOT, 'remotion/src/index.ts'), publicDir: path.join(ROOT, 'assets')});
const browserExecutable = process.env.CHROME ?? '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
const chromiumOptions = {gl: 'swangle'};
const composition = await selectComposition({serveUrl, id: 'Main', browserExecutable, chromiumOptions});
if (args[0] === '--stills') {
  const frames = args[1].split(',').map(Number);
  const dir = path.resolve(args[2]);
  for (const frame of frames) {
    await renderStill({serveUrl, composition, frame, output: path.join(dir, `f${String(frame).padStart(4, '0')}.png`), browserExecutable, chromiumOptions, scale: Number(process.env.SCALE ?? 0.5)});
    process.stdout.write(`still ${frame}\n`);
  }
} else {
  const out = path.resolve(args[0] ?? path.join(ROOT, 'preview/preview.mp4'));
  let last = -1;
  await renderMedia({
    serveUrl, composition, codec: 'h264', outputLocation: out, browserExecutable, chromiumOptions,
    // One tab: on Linux Remotion runs Chrome --single-process, and with 2+ tabs frames leak into each other's captures
    // (stale tiles, layers missing). Tested: CONC 4 and 2 corrupt, any GL backend; CONC 1 clean and faster here.
    concurrency: Number(process.env.CONC ?? 1), crf: 18, pixelFormat: 'yuv420p', audioCodec: 'aac', audioBitrate: '192k',
    colorSpace: 'bt709', frameRange: process.env.RANGE ? process.env.RANGE.split('-').map(Number) : null,
    onProgress: ({progress}) => { const p = Math.floor(progress * 20); if (p !== last) { last = p; process.stdout.write(`render ${Math.round(progress * 100)}%\n`); } },
  });
  console.log('rendered', out);
}
