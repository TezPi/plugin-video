// Bundle once, render a list of frames as PNG stills (review loop). Usage: node stills.mjs <outDir> f1 f2 ...
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path';
const [out, ...frames] = process.argv.slice(2);
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('../assets') });
const composition = await selectComposition({ serveUrl, id: 'Main', browserExecutable });
for (const f of frames.map(Number)) {
  await renderStill({ serveUrl, composition, frame: f, output: path.join(out, `f${String(f).padStart(4, '0')}.png`), browserExecutable, scale: 0.5 });
  process.stdout.write(`${f} `);
}
console.log('done');
