// Renders the film. Usage:
//   node remotion/render.mjs out/raw.mov                 full film with PCM sound (feed this to finish_and_qa.sh); .mp4 = AAC
//   One render at a time: one already fills 4 cores (~5 fps); three side by side were no faster and hit the 14 GB memory cap.
//   node remotion/render.mjs out/mix.wav                 sound only (VO + SFX + score), to re-mux onto a picture render
//   RANGE=100-200 node remotion/render.mjs part.mp4      frames 100..200
//   node remotion/render.mjs --stills 30,120 out/stills  PNG stills (SCALE=0.5 default)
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
  const out = path.resolve(args[0] ?? path.join(ROOT, 'out/raw.mp4'));
  let last = -1;
  const t0 = Date.now();
  const audioOnly = out.endsWith('.wav');
  await renderMedia({
    serveUrl, composition, codec: audioOnly ? 'wav' : 'h264', outputLocation: out, browserExecutable, chromiumOptions,
    // One tab: on Linux Remotion runs Chrome --single-process; 2+ tabs leaked frames into each other in the previous project.
    concurrency: Number(process.env.CONC ?? 1), ...(audioOnly ? {} : {crf: 17, pixelFormat: 'yuv420p', audioCodec: out.endsWith('.mov') ? 'pcm-16' : 'aac', ...(out.endsWith('.mov') ? {} : {audioBitrate: '256k'}), colorSpace: 'bt709'}),
    frameRange: process.env.RANGE ? process.env.RANGE.split('-').map(Number) : null,
    onProgress: ({progress, renderedFrames}) => { const p = Math.floor(progress * 50); if (p !== last) { last = p; process.stdout.write(`render ${Math.round(progress * 100)}% (${renderedFrames} f, ${((Date.now() - t0) / 1000).toFixed(0)} s)\n`); } },
  });
  console.log('rendered', out);
}
