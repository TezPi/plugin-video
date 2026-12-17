import React from 'react';
import {Composition, continueRender, delayRender, staticFile} from 'remotion';
import {Main} from './Main';
import timeline from './timeline.json';

// Be Vietnam Pro (OFL), loaded before any frame renders so Vietnamese diacritics never fall back.
const WEIGHTS: [string, number][] = [['Regular', 400], ['Medium', 500], ['SemiBold', 600], ['Bold', 700], ['ExtraBold', 800]];
if (typeof window !== 'undefined' && 'FontFace' in window) {
  const h = delayRender('fonts');
  Promise.all(WEIGHTS.map(([n, w]) => new FontFace('Be Vietnam Pro', `url(${staticFile(`fonts/BeVietnamPro-${n}.ttf`)})`, {weight: String(w)}).load().then((ff) => document.fonts.add(ff))))
    .then(() => continueRender(h))
    .catch((e) => { console.error(e); continueRender(h); });
}

export const Root: React.FC = () => (
  <Composition id="Main" component={Main} durationInFrames={timeline.durationInFrames} fps={timeline.fps} width={timeline.width} height={timeline.height} />
);
