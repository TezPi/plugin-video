# r3_grid_push motion spec

Target: /root/.claude/uploads/3721e201-4f28-5eac-bc04-0b6d9b1f3d3b/62ba44e1-2aOboRK6uBv5uKsMTsP1kxyexvcFRdpuVOF3iJ5E.mp4 (28.9s, 2.70s)   Fps: 30   Frame: [960, 540]
Destination: AIPOWER v3 Remotion 1920x1080@30 (Remotion; apply with motion-transfer/assets/remotion/transfer.tsx)
Fidelity: mixed
Reference capture: .reanimate/r3_grid_push/ref (transfer.py analyze)

## Structure (static)
| element | role | box at anchor (x,y,w,h) | anchor |
|---|---|---|---|
| camera | picture motion (push/pan/roll) | full frame | start |

## Timeline (t=0 is the first analysed frame)
| # | element | property | from → to | start ms | duration ms | easing (fitted) | family | spring fit | V2 token | source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | camera | translateY | 0.0 → 218.066 px | 0 | 833 | cubic-bezier(0.212, 0.788, 0.835, 0.954) rmse 0.0001 (≈easeOutCubic) | out | d14.44 k37.0 rmse 0.0257 | EASE_OUT_QUAD (rmse 0.0425) | video_track + easing.ts → **bezier** |
| 2 | camera | translateX | 0.606 → 297.313 px | 700 | 1733 | cubic-bezier(0.615, 0.16, 0.22, 0.85) rmse 0.0273 (≈ease-in-out) | in-out | d8.42 k7.2 rmse 0.0822 | SMOOTH_50_50 (rmse 0.0734) | video_track + easing.ts → **bezier** |
| 3 | camera | scale | 1.0008 → 1.3119 × | 1267 | 33 | cubic-bezier(0.0, 0.0, 1.0, 1.0) rmse 0.0 (≈linear) | linear | d1.74 k2273.5 rmse 0.0 | APPLE_IOS_SHEET (rmse 0.0) | video_track + easing.ts → **bezier** |
| 4 | camera | translateY | 232.489 → 465.024 px | 1267 | 100 | cubic-bezier(0.125, 1.259, 0.237, 0.933) rmse 0.0 (≈easeOutExpo) | out | d87.12 k5000.0 rmse 0.039 | M3_EMPHASIZED_DECEL (rmse 0.0452) | video_track + easing.ts → **bezier** |

Rows marked `use: spring` overshoot or fit a Remotion spring better than any bezier.
The V2 token is the nearest Pillar 2 name (DS-1 naming); the fitted curve is what the clone uses for cloned rows.

## Remotion (frames at the reference fps; transfer.tsx rescales to the composition fps)
```ts
const camera_translateY_1 = interpolate(frame, [0, 25], [0.0, 218.066], {easing: Easing.bezier(0.212, 0.788, 0.835, 0.954), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const camera_translateX_1 = interpolate(frame, [21, 73], [0.606, 297.313], {easing: Easing.bezier(0.615, 0.16, 0.22, 0.85), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const camera_scale_1 = interpolate(frame, [38, 39], [1.0008, 1.3119], {easing: Easing.bezier(0.0, 0.0, 1.0, 1.0), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const camera_translateY_2 = interpolate(frame, [38, 41], [232.489, 465.024], {easing: Easing.bezier(0.125, 1.259, 0.237, 0.933), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
```

## Style facts needed for the motion
?

## Additions (mixed only)
–
