# A_hero_word motion spec

Target: /root/.claude/uploads/e770cd3d-158f-5192-99af-97d79a0e8e78/88136aed-1794196454583_565168750242078752_1638721180733856586.mp4 (0.3s, 1.10s)   Fps: 30   Frame: [960, 540]
Destination: <Remotion composition> (Remotion; apply with motion-transfer/assets/remotion/transfer.tsx)
Fidelity: motion
Reference capture: .reanimate/A_hero_word/ref (transfer.py analyze)

## Structure (static)
| element | role | box at anchor (x,y,w,h) | anchor |
|---|---|---|---|
| hero | ? | 270, 196, 420, 96 | end |

## Timeline (t=0 is the first analysed frame)
| # | element | property | from → to | start ms | duration ms | easing (fitted) | family | spring fit | V2 token | source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | hero | opacity | 0.11 → 0.0  | 0 | 133 | cubic-bezier(1.0, 0.0, 1.0, 0.0) rmse 1.0778 (≈easeInExpo) | in | d0.5 k497.9 rmse 1.082 | EASE_IN_BACK_ANTICIPATION (rmse 1.031) | video_track + easing.ts → **bezier** |
| 2 | hero | translateY | 386.9722 → 0.241 px | 33 | 967 | hidden start, extrapolated from frame 1.0 | out | d56.65 k96.5 rmse 0.1745 | SPRING_HEAVY_CINEMATIC (rmse 0.0897) | video_track + easing.ts → **spring** |
| 3 | hero | opacity | 0.0 → 0.98  | 367 | 367 | cubic-bezier(0.907, 0.169, 0.0, 1.0) rmse 0.0102 (≈easeInOutExpo) | in-out | d20.74 k223.7 rmse 0.0769 | EXTREME_SNAP_90_90 (rmse 0.0686) | video_track + easing.ts → **bezier** |
| 4 | hero | translateX | 12.8115 → -0.139 px | 467 | 100 | hidden start, extrapolated from frame 14.01 | spring/back +87.0% | d4.2 k2281.3 rmse 0.0 | SPRING_SNAPPY_UI (rmse 0.4026) | video_track + easing.ts → **spring** |
| 5 | hero | scale | 0.6882 → 1.0 × | 567 | 500 | cubic-bezier(0.114, 0.564, 0.342, 0.938) rmse 0.0008 (≈easeOutCirc) | out | d28.51 k160.4 rmse 0.0306 | EASE_OUT_CUBIC (rmse 0.0331) | video_track + easing.ts → **bezier** |

Rows marked `use: spring` overshoot or fit a Remotion spring better than any bezier.
The V2 token is the nearest Pillar 2 name (DS-1 naming); the fitted curve is what the clone uses for cloned rows.

## Remotion (frames at the reference fps; transfer.tsx rescales to the composition fps)
```ts
const hero_opacity_1 = interpolate(frame, [0, 4], [0.11, 0.0], {easing: Easing.bezier(1.0, 0.0, 1.0, 0.0), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const hero_translateY_1 = interpolate(spring({frame: frame - 1.0, fps, config: {damping: 56.65, stiffness: 96.5, mass: 1}}), [0, 1], [386.9722, 0.241]);
const hero_opacity_2 = interpolate(frame, [11, 22], [0.0, 0.98], {easing: Easing.bezier(0.907, 0.169, 0.0, 1.0), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const hero_translateX_1 = interpolate(spring({frame: frame - 14.01, fps, config: {damping: 4.2, stiffness: 2281.3, mass: 1}}), [0, 1], [12.8115, -0.139]);
const hero_scale_1 = interpolate(frame, [17, 32], [0.6882, 1.0], {easing: Easing.bezier(0.114, 0.564, 0.342, 0.938), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
```

## Style facts needed for the motion
?

## Additions (mixed only)
–
