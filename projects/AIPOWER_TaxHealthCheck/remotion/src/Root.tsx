import React from 'react';
import { Composition } from 'remotion';
import { Main } from './Main';
import TL from '../../timeline/timeline.json';

const m: any = (TL as any).meta;
export const Root: React.FC = () => (
  <Composition id="Main" component={Main} durationInFrames={m.duration} fps={m.fps} width={m.width} height={m.height} />
);
