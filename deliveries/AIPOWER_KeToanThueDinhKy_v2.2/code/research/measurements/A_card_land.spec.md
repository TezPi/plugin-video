# A_card_land motion spec

Target: /root/.claude/uploads/e770cd3d-158f-5192-99af-97d79a0e8e78/88136aed-1794196454583_565168750242078752_1638721180733856586.mp4 (2.35s, 0.95s)   Fps: 30   Frame: [960, 540]
Destination: <Remotion composition> (Remotion; apply with motion-transfer/assets/remotion/transfer.tsx)
Fidelity: motion
Reference capture: .reanimate/A_card_land/ref (transfer.py analyze)

## Structure (static)
| element | role | box at anchor (x,y,w,h) | anchor |
|---|---|---|---|
| card | ? | 262, 136, 436, 248 | end |

## Timeline (t=0 is the first analysed frame)
| # | element | property | from → to | start ms | duration ms | easing (fitted) | family | spring fit | V2 token | source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | card | scale | -0.1956 → 0.9981 × | -67 | 900 | hidden start, extrapolated from frame -1.22 | spring/back +5.6% | d15.58 k132.5 rmse 0.0084 | SPRING_CRITICALLY_DAMPED (rmse 0.0475) | video_track + easing.ts → **spring** |
| 2 | card | translateY | 194.9941 → 0.442 px | 0 | 833 | hidden start, extrapolated from frame 0.62 | spring/back +3.8% | d18.03 k156.7 rmse 2.4405 | SPRING_CRITICALLY_DAMPED (rmse 0.0454) | video_track + easing.ts → **spring** |
| 3 | card | opacity | 0.0 → 0.955  | 33 | 267 | cubic-bezier(0.321, 0.28, 0.0, 0.702) rmse 0.0765 (≈ease) | out | d45.57 k511.3 rmse 0.1001 | SNAPPY_ENTER_20_80 (rmse 0.1014) | video_track + easing.ts → **bezier** |
| 4 | card | rotate | 6.5537 → 0.095 deg | 100 | 700 | hidden start, extrapolated from frame 3.0 | spring/back +13.7% | d10.8 k102.1 rmse 1.6131 | SPRING_CRITICALLY_DAMPED (rmse 0.0823) | video_track + easing.ts → **spring** |

Rows marked `use: spring` overshoot or fit a Remotion spring better than any bezier.
The V2 token is the nearest Pillar 2 name (DS-1 naming); the fitted curve is what the clone uses for cloned rows.

## Remotion (frames at the reference fps; transfer.tsx rescales to the composition fps)
```ts
const card_scale_1 = interpolate(spring({frame: frame - -1.22, fps, config: {damping: 15.58, stiffness: 132.5, mass: 1}}), [0, 1], [-0.1956, 0.9981]);
const card_translateY_1 = interpolate(spring({frame: frame - 0.62, fps, config: {damping: 18.03, stiffness: 156.7, mass: 1}}), [0, 1], [194.9941, 0.442]);
const card_opacity_1 = interpolate(frame, [1, 9], [0.0, 0.955], {easing: Easing.bezier(0.321, 0.28, 0.0, 0.702), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const card_rotate_1 = interpolate(spring({frame: frame - 3.0, fps, config: {damping: 10.8, stiffness: 102.1, mass: 1}}), [0, 1], [6.5537, 0.095]);
```

## Style facts needed for the motion
?

## Additions (mixed only)
–
