# R_cta_pill motion spec

Target: preview/AIPOWER_KeToanThue_v2.mp4 (67.8s, 1.10s)   Fps: 30   Frame: [960, 540]
Destination: <Remotion composition> (Remotion; apply with motion-transfer/assets/remotion/transfer.tsx)
Fidelity: motion
Reference capture: .reanimate/R_cta_pill/ref (transfer.py analyze)

## Structure (static)
| element | role | box at anchor (x,y,w,h) | anchor |
|---|---|---|---|
| pill | ? | 280, 326, 400, 68 | end |

## Timeline (t=0 is the first analysed frame)
| # | element | property | from → to | start ms | duration ms | easing (fitted) | family | spring fit | V2 token | source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | pill | translateY | 66.464 → -0.071 px | 67 | 600 | hidden start, extrapolated from frame 2.11 | out | d183.98 k112.4 rmse 0.5071 | SPRING_CRITICALLY_DAMPED (rmse 0.0711) | video_track + easing.ts → **spring** |
| 2 | pill | opacity | 0.0 → 0.976  | 100 | 600 | cubic-bezier(0.071, 0.481, 0.0, 0.884) rmse 0.023 (≈easeOutCirc) | out +1.1% | d31.31 k162.6 rmse 0.0628 | M3_EMPHASIZED_DECEL (rmse 0.0616) | video_track + easing.ts → **bezier** |

Rows marked `use: spring` overshoot or fit a Remotion spring better than any bezier.
The V2 token is the nearest Pillar 2 name (DS-1 naming); the fitted curve is what the clone uses for cloned rows.

## Remotion (frames at the reference fps; transfer.tsx rescales to the composition fps)
```ts
const pill_translateY_1 = interpolate(spring({frame: frame - 2.11, fps, config: {damping: 183.98, stiffness: 112.4, mass: 1}}), [0, 1], [66.464, -0.071]);
const pill_opacity_1 = interpolate(frame, [3, 21], [0.0, 0.976], {easing: Easing.bezier(0.071, 0.481, 0.0, 0.884), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
```

## Style facts needed for the motion
?

## Additions (mixed only)
–
