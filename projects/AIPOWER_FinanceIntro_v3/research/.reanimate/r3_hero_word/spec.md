# r3_hero_word motion spec

Target: /root/.claude/uploads/3721e201-4f28-5eac-bc04-0b6d9b1f3d3b/62ba44e1-2aOboRK6uBv5uKsMTsP1kxyexvcFRdpuVOF3iJ5E.mp4 (0.5s, 1.30s)   Fps: 30   Frame: [960, 540]
Destination: AIPOWER v3 Remotion 1920x1080@30 (Remotion; apply with motion-transfer/assets/remotion/transfer.tsx)
Fidelity: mixed
Reference capture: .reanimate/r3_hero_word/ref (transfer.py analyze)

## Structure (static)
| element | role | box at anchor (x,y,w,h) | anchor |
|---|---|---|---|
| hero | ? | 270, 318, 420, 105 | end |

## Timeline (t=0 is the first analysed frame)
| # | element | property | from → to | start ms | duration ms | easing (fitted) | family | spring fit | V2 token | source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | hero | translateX | 73.38 → 0.341 px | 0 | 933 | cubic-bezier(1.0, -0.449, 1.0, -1.5) rmse 0.535 (≈easeInExpo) | in | d8.42 k1.0 rmse 0.7459 | EASE_IN_BACK_ANTICIPATION (rmse 0.8307) | video_track + easing.ts → **bezier** |
| 2 | hero | translateY | 15.027 → -0.073 px | 0 | 1233 | cubic-bezier(0.403, -1.5, 0.0, 0.424) rmse 1.1931 (≈ease-in) | spring/back +337.3% | d8.42 k6.6 rmse 1.2897 | SPRING_HEAVY_CINEMATIC (rmse 1.4077) | video_track + easing.ts → **spring** |
| 3 | hero | opacity | 1.0 → 0.0  | 33 | 200 | cubic-bezier(0.558, 1.0, 0.0, 1.0) rmse 0.0773 (≈easeOutQuart) | out | d95.12 k5000.0 rmse 0.0167 | SPRING_SNAPPY_UI (rmse 0.2324) | video_track + easing.ts → **spring** |
| 4 | hero | rotate | -0.8408 → 0.7456 deg | 133 | 200 | cubic-bezier(0.916, 2.374, 0.449, -0.435) rmse 0.1073 (≈easeOutCubic) | out | d80.0 k1383.4 rmse 0.1886 | PUNCHY_ENTER_15_85 (rmse 0.196) | video_track + easing.ts → **bezier** |
| 5 | hero | scale | 0.8532 → 0.9936 × | 133 | 200 | cubic-bezier(0.243, 2.5, 0.887, 2.5) rmse 0.9 (≈easeOutBack) | spring/back +213.2% | d0.5 k356.0 rmse 0.9719 | SPRING_SNAPPY_UI (rmse 1.6412) | video_track + easing.ts → **spring** |
| 6 | hero | opacity | 0.0 → 1.0  | 867 | 400 | cubic-bezier(0.0, 0.618, 0.42, 0.0) rmse 0.2314 (≈linear) | in-out | d1.42 k14.3 rmse 0.2636 | xCurve (rmse 0.2819) | video_track + easing.ts → **bezier** |
| 7 | hero | scale | 0.9936 → 1.0 × | 1067 | 200 | cubic-bezier(0.392, 2.5, 0.702, -0.077) rmse 0.4195 (≈easeOutBack) | spring/back +89.9% | d1.98 k1526.6 rmse 0.0859 | SPRING_SNAPPY_UI (rmse 0.742) | video_track + easing.ts → **spring** |

Rows marked `use: spring` overshoot or fit a Remotion spring better than any bezier.
The V2 token is the nearest Pillar 2 name (DS-1 naming); the fitted curve is what the clone uses for cloned rows.

## Remotion (frames at the reference fps; transfer.tsx rescales to the composition fps)
```ts
const hero_translateX_1 = interpolate(frame, [0, 28], [73.38, 0.341], {easing: Easing.bezier(1.0, -0.449, 1.0, -1.5), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const hero_translateY_1 = interpolate(spring({frame: frame - 2.0, fps, config: {damping: 8.42, stiffness: 6.6, mass: 1}}), [0, 1], [15.027, -0.073]);
const hero_opacity_1 = interpolate(spring({frame: frame - 1.69, fps, config: {damping: 95.12, stiffness: 5000.0, mass: 1}}), [0, 1], [1.0, 0.0]);
const hero_rotate_1 = interpolate(frame, [4, 10], [-0.8408, 0.7456], {easing: Easing.bezier(0.916, 2.374, 0.449, -0.435), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const hero_scale_1 = interpolate(spring({frame: frame - 2.63, fps, config: {damping: 0.5, stiffness: 356.0, mass: 1}}), [0, 1], [0.8532, 0.9936]);
const hero_opacity_2 = interpolate(frame, [26, 38], [0.0, 1.0], {easing: Easing.bezier(0.0, 0.618, 0.42, 0.0), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const hero_scale_2 = interpolate(spring({frame: frame - 31.98, fps, config: {damping: 1.98, stiffness: 1526.6, mass: 1}}), [0, 1], [0.9936, 1.0]);
```

## Style facts needed for the motion
?

## Additions (mixed only)
–
