// Rebuilds projects/AIPOWER_TaxHealthCheck/assets from the plugin resources in the repo root.
// node tools/prepare_assets.cjs   (needs playwright + ffmpeg on PATH)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../../..'), OUT = path.resolve(__dirname, '../assets');
const I3D = path.join(ROOT, 'icon tổng hợp/icon tổng hợp/icon 3d');
const ICONS = { // role -> source svg (3D set from the plugin library)
  shield: 'sheild-dynamic-color.svg', magnifier: 'search.svg', warning: 'caution.svg', calendar: 'calendar.svg',
  clock: 'clock.svg', chat: 'chat-bubble-dynamic-color.svg', chat_text: 'chat-text-dynamic-color.svg',
  expert: 'boy-dynamic-color.svg', tick: 'tick-dynamic-color.svg', chart: 'chart-dynamic-color.svg',
  contract: 'contract.svg', calculator: 'calculator-dynamic-color.svg', coin: 'dollar-dollar-color.svg',
  folder: 'folder-dynamic-color.svg', lock: 'lock-dynamic-color.svg', target: 'target-dynamic-color.svg',
  docs: 'copy-dynamic-color.svg', invoice: 'file-text-dynamic-color.svg',
};
const SFX = { // role -> source wav in sound/
  digital_impact: 'Digital_Analog/DIGITAL ANALOG 2.wav', hit_low: 'Hits/HIT 7.wav',
  pop_a: 'V4_Green_Dashboard_UI/V4_02_pop_01.14s.wav', pop_b: 'V4_Green_Dashboard_UI/V4_03_pop_01.30s.wav',
  pop_c: 'V9_GetWise_Paid_UI/V9_06_pop_04.56s.wav', click_a: 'V4_Green_Dashboard_UI/V4_07_click_04.24s.wav',
  click_b: 'V9_GetWise_Paid_UI/V9_18_click_13.96s.wav', tick: 'V5_Document_Highlight/V5_04_click_03.04s.wav',
  whoosh_a: 'V9_GetWise_Paid_UI/V9_02_whoosh_02.01s.wav', whoosh_b: 'V9_GetWise_Paid_UI/V9_12_whoosh_08.53s.wav',
  swoosh: 'V4_Green_Dashboard_UI/V4_04_swoosh_01.66s.wav', sweep: 'Transitions/TRANSITION 5.wav',
  scan: 'Digital_Analog/DIGITAL ANALOG 12.wav', data: 'Digital_Analog/DIGITAL ANALOG 9.wav',
  boom_logo: 'V9_GetWise_Paid_UI/V9_15_boom-impact_11.46s.wav', impact_soft: 'V3_Gemini3_UI/V3_04_boom-impact_05.03s.wav',
  flash: 'Transitions/TRANSITION 3.wav', riser_short: 'Risers/RISER 4.wav', bed: 'Ambient/AMBIENT 3.wav',
};
const BLUE = '#253f9e';
async function raster(page, svg, out, width) {
  await page.setContent(`<style>html,body{margin:0;background:transparent}</style><img id=i src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}">`);
  const [nw, nh] = await page.evaluate(() => new Promise(r => { const i = document.getElementById('i'); const f = () => r([i.naturalWidth, i.naturalHeight]); i.complete ? f() : (i.onload = f); }));
  const w = width, h = Math.round(width * nh / nw);
  await page.setViewportSize({ width: w, height: h });
  await page.evaluate(([w, h]) => Object.assign(document.getElementById('i').style, { width: w + 'px', height: h + 'px', display: 'block' }), [w, h]);
  await page.screenshot({ path: out, omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
  return [w, h];
}
// Wordmark only: strip the mark (polygons + node circles), crop the viewBox to the letters.
async function wordmark(page, file, color) {
  let svg = fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/<polygon[^>]*\/>/g, '').replace(/<circle[^>]*\/>/g, '');
  await page.setContent(svg);
  const b = await page.evaluate(() => { const g = document.querySelector('svg > g'); const r = g.getBBox(); return [r.x, r.y, r.width, r.height]; });
  svg = svg.replace(/viewBox="[^"]*"/, `viewBox="${b.join(' ')}"`).split(BLUE).join(color);
  return { svg, bbox: b };
}
(async () => {
  const meta = { images: {}, sfx: {} };
  const br = await chromium.launch(); const page = await br.newPage();
  for (const [lock, file] of [['main', 'LOGO_Main_AIPOWER_FINANCE.svg'], ['sub', 'LOGO_Sub_AIPOWER_FINANCE.svg']]) {
    for (const [tone, color] of [['blue', BLUE], ['white', '#ffffff']]) {
      const { svg, bbox } = await wordmark(page, file, color);
      const id = `wordmark_${lock}_${tone}`, W = lock === 'main' ? 2400 : 1200;
      const [w, h] = await raster(page, svg, path.join(OUT, 'img', id + '.png'), W);
      meta.images[id] = { file: `img/${id}.png`, w, h, svgBox: bbox, note: 'letters only; mark is rebuilt as vectors from the SVG polygons' };
    }
  }
  for (const [role, f] of Object.entries(ICONS)) {
    const id = 'icon_' + role;
    const [w, h] = await raster(page, fs.readFileSync(path.join(I3D, f), 'utf8'), path.join(OUT, 'img', id + '.png'), 512);
    meta.images[id] = { file: `img/${id}.png`, w, h, source: `icon tổng hợp/icon tổng hợp/icon 3d/${f}` };
  }
  await br.close();
  for (const [role, f] of Object.entries(SFX)) {
    const id = 'sfx_' + role, dst = path.join(OUT, 'sfx', id + '.wav');
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(ROOT, 'sound', f), '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', dst]);
    const dur = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', dst]).toString().trim();
    meta.sfx[id] = { file: `sfx/${id}.wav`, dur, source: `sound/${f}` };
  }
  fs.writeFileSync(path.join(OUT, 'assets.json'), JSON.stringify(meta, null, 2));
  console.log('images', Object.keys(meta.images).length, 'sfx', Object.keys(meta.sfx).length);
})();
