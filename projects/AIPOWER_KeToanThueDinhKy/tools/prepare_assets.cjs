// Rasterise the repo's SVG resources (logo wordmarks, icons, illustration) to transparent PNGs
// at 2x their largest on-screen size, and copy the chosen sound effects. After Effects cannot
// import SVG, so both hosts use the same PNGs. The logo MARK stays vector (shape layers in AE).
// Run from the project folder: NODE_PATH=$(npm root -g) node tools/prepare_assets.cjs
// Icons are then moved onto the brand hue (#253F9E, ~227 deg) with ImageMagick:
//   for f in assets/img/icon_*.png; do convert "$f" -modulate 86,82,108.3 "$f"; done
// (F-icon azure ~212 deg -> +14.6 deg; the warm 3D icons are not used: off-brand colours.)
const {chromium} = require('playwright');
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '../../..');
const OUT = path.resolve(__dirname, '../assets/img');
const SFX_OUT = path.resolve(__dirname, '../assets/sfx');
fs.mkdirSync(OUT, {recursive: true});
fs.mkdirSync(SFX_OUT, {recursive: true});

const ICN = path.join(REPO, 'icon');
const IMG = [
  // [out name, source svg, px width]
  ['icon_mic.png', path.join(ICN, 'F-Microphone.svg'), 120],
  ['icon_video.png', path.join(ICN, 'F-Video.svg'), 120],
  ['icon_calendar.png', path.join(ICN, 'F-Calendar.svg'), 240],
  ['icon_chatbubbles.png', path.join(ICN, 'F-Chat Bubbles.svg'), 220],
  ['icon_folder.png', path.join(ICN, 'F-Folder.svg'), 240],
  ['icon_shield.png', path.join(ICN, 'F-Shield Done.svg'), 240],
  ['icon_calculator.png', path.join(ICN, 'F-Calculator.svg'), 240],
  ['icon_chartbar.png', path.join(ICN, 'F-Chart Bar.svg'), 240],
  ['icon_send.png', path.join(ICN, 'F-Send.svg'), 160],
];

// Wordmark only (mark removed) so the mark can be rebuilt as animatable vector shapes.
function wordmarkOnly(file, fill) {
  let s = fs.readFileSync(file, 'utf8').replace(/<\?xml[^>]*>/, '');
  if (fill === 'blue') {
    s = s.replace(/<g>\s*<polygon[\s\S]*?<\/g>/, '');
  } else {
    // white variant: drop the mark paths (they start at these coordinates) and the clip
    s = s.replace(/<path d="M(34\.48|70\.48|59\.19|0 90\.93|95\.57)[^>]*\/>\s*/g, '');
  }
  return s.replace(/viewBox="[^"]*"/, 'viewBox="126 40 630 52"').replace(/width="756"/, '').replace(/height="91"/, '');
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  async function shoot(svg, out, w) {
    await p.setContent(`<html><body style="margin:0;background:transparent"><div id="w" style="width:${w}px;display:inline-block;line-height:0">${svg}</div></body></html>`);
    await p.addStyleTag({content: '#w svg{width:100%;height:auto;display:block}'});
    await p.waitForTimeout(150);
    const el = await p.$('#w');
    await el.screenshot({path: path.join(OUT, out), omitBackground: true});
    console.log('img', out);
  }
  for (const [out, src, w] of IMG) await shoot(fs.readFileSync(src, 'utf8').replace(/<\?xml[^>]*>/, ''), out, w);
  await shoot(wordmarkOnly(path.join(REPO, 'LOGO_Main_AIPOWER_FINANCE.svg'), 'blue'), 'wordmark_blue.png', 2520);
  await b.close();

  const S = path.join(REPO, 'sound');
  const C450 = path.join(S, '450 cinematic sound effects');
  const SFX = {
    'sfx_alert.wav': path.join(C450, 'Digital HUD Interface Sounds/Notification.wav'),
    'sfx_select.wav': path.join(C450, 'Digital HUD Interface Sounds/Select - 02.wav'),
    'sfx_confirm.wav': path.join(C450, 'Digital HUD Interface Sounds/Select - 03.wav'),
    'sfx_chime.wav': path.join(C450, 'Digital HUD Interface Sounds/Right (bells).wav'),
    'sfx_type.wav': path.join(C450, 'Digital HUD Interface Sounds/Digital Type Text.wav'),
    'sfx_click.wav': path.join(C450, 'Clicks/Click_02.wav'),
    'sfx_swish_fast.wav': path.join(C450, 'Swishes/Fast swish.wav'),
    'sfx_swish_soft.wav': path.join(C450, 'Swishes/Golden swoosh.wav'),
    'sfx_swoosh_sharp.wav': path.join(C450, 'Swishes/Sharp swoosh.wav'),
    'sfx_sub.wav': path.join(C450, 'Subdrop Low/SD_Low_02.wav'),
    'sfx_pop_a.wav': path.join(S, 'V4_Green_Dashboard_UI/V4_02_pop_01.14s.wav'),
    'sfx_pop_b.wav': path.join(S, 'V8_Audio_Language_UI/V8_05_pop_02.48s.wav'),
    'sfx_tick.wav': path.join(S, 'V8_Audio_Language_UI/V8_03_click_01.64s.wav'),
    'bed_ambient.wav': path.join(S, 'Ambient/AMBIENT 2.wav'),
  };
  for (const [out, src] of Object.entries(SFX)) {
    fs.copyFileSync(src, path.join(SFX_OUT, out));
    console.log('sfx', out);
  }
})();
