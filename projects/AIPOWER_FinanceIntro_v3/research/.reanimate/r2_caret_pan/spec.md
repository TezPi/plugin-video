# r2_caret_pan motion spec

Target: /root/.claude/uploads/3721e201-4f28-5eac-bc04-0b6d9b1f3d3b/51a21525-2aOboRK6uBv12gzbTSee4H17GQ7R8ad37DDYpVvE.mp4 (10.0s, 2.00s)   Fps: 30   Frame: [960, 540]
Destination: AIPOWER v3 Remotion 1920x1080@30 (Remotion; apply with motion-transfer/assets/remotion/transfer.tsx)
Fidelity: mixed
Reference capture: .reanimate/r2_caret_pan/ref (transfer.py analyze)

## Structure (static)
| element | role | box at anchor (x,y,w,h) | anchor |
|---|---|---|---|
| camera | picture motion (push/pan/roll) | full frame | start |

## Timeline (t=0 is the first analysed frame)
| # | element | property | from → to | start ms | duration ms | easing (fitted) | family | spring fit | V2 token | source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | camera | translateX | 0.0 → -577.259 px | 0 | 1967 | cubic-bezier(0.521, 0.233, 0.644, 1.035) rmse 0.0371 (≈ease-in-out) | in-out | d8.42 k4.4 rmse 0.0793 | EASE_IN_OUT_SINE (rmse 0.0424) | video_track + easing.ts → **bezier** |
| 2 | camera | translateY | -0.04 → -6.251 px | 333 | 33 | cubic-bezier(0.0, 0.0, 1.0, 1.0) rmse 0.0 (≈linear) | linear | d1.74 k2273.5 rmse 0.0 | APPLE_IOS_SHEET (rmse 0.0) | video_track + easing.ts → **bezier** |
| 3 | camera | rotate | 0.5786 → 2.2194 deg | 867 | 200 | cubic-bezier(0.47, -0.086, 1.0, 0.994) rmse 0.0535 (≈ease-in) | in | d6.08 k128.1 rmse 0.0529 | EASE_IN_QUAD (rmse 0.057) | video_track + easing.ts → **bezier** |
| 4 | camera | scale | 1.0061 → 0.9451 × | 867 | 200 | cubic-bezier(0.414, 0.281, 0.0, -0.876) rmse 0.0361 (≈easeInCubic) | in | d5.14 k156.4 rmse 0.0586 | WHIP_EXIT_85_15 (rmse 0.0749) | video_track + easing.ts → **bezier** |
| 5 | camera | translateY | -6.422 → -12.017 px | 867 | 200 | cubic-bezier(0.948, 0.881, 0.0, 0.325) rmse 0.0293 (≈linear) | in-out | d18.71 k192.8 rmse 0.0468 | EASE_IN_OUT_SINE (rmse 0.0869) | video_track + easing.ts → **bezier** |

Rows marked `use: spring` overshoot or fit a Remotion spring better than any bezier.
The V2 token is the nearest Pillar 2 name (DS-1 naming); the fitted curve is what the clone uses for cloned rows.

## Remotion (frames at the reference fps; transfer.tsx rescales to the composition fps)
```ts
const camera_translateX_1 = interpolate(frame, [0, 59], [0.0, -577.259], {easing: Easing.bezier(0.521, 0.233, 0.644, 1.035), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const camera_translateY_1 = interpolate(frame, [10, 11], [-0.04, -6.251], {easing: Easing.bezier(0.0, 0.0, 1.0, 1.0), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const camera_rotate_1 = interpolate(frame, [26, 32], [0.5786, 2.2194], {easing: Easing.bezier(0.47, -0.086, 1.0, 0.994), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const camera_scale_1 = interpolate(frame, [26, 32], [1.0061, 0.9451], {easing: Easing.bezier(0.414, 0.281, 0.0, -0.876), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const camera_translateY_2 = interpolate(frame, [26, 32], [-6.422, -12.017], {easing: Easing.bezier(0.948, 0.881, 0.0, 0.325), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
```

## Style facts needed for the motion
?

## Additions (mixed only)
–
