# r3_card_land motion spec

Target: /root/.claude/uploads/3721e201-4f28-5eac-bc04-0b6d9b1f3d3b/62ba44e1-2aOboRK6uBv5uKsMTsP1kxyexvcFRdpuVOF3iJ5E.mp4 (2.4s, 1.30s)   Fps: 30   Frame: [960, 540]
Destination: AIPOWER v3 Remotion 1920x1080@30 (Remotion; apply with motion-transfer/assets/remotion/transfer.tsx)
Fidelity: mixed
Reference capture: .reanimate/r3_card_land/ref (transfer.py analyze)

## Structure (static)
| element | role | box at anchor (x,y,w,h) | anchor |
|---|---|---|---|
| card | ? | 281, 165, 394, 218 | end |

## Timeline (t=0 is the first analysed frame)
| # | element | property | from → to | start ms | duration ms | easing (fitted) | family | spring fit | V2 token | source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | card | scale | -0.3862 → 1.0035 × | -100 | 900 | hidden start, extrapolated from frame -2.57 | spring/back +4.8% | d15.94 k131.5 rmse 0.009 | SPRING_CRITICALLY_DAMPED (rmse 0.0424) | video_track + easing.ts → **spring** |
| 2 | card | translateY | 193.0328 → -0.773 px | -33 | 833 | hidden start, extrapolated from frame -0.5 | spring/back +3.4% | d18.34 k156.3 rmse 2.3693 | SPRING_CRITICALLY_DAMPED (rmse 0.0417) | video_track + easing.ts → **spring** |
| 3 | card | opacity | 0.0 → 0.969  | 33 | 1033 | cubic-bezier(0.0, 0.314, 0.0, 0.997) rmse 0.047 (≈easeOutExpo) | spring/back +3.0% | d23.63 k86.6 rmse 0.0761 | SPRING_CRITICALLY_DAMPED (rmse 0.1145) | video_track + easing.ts → **spring** |
| 4 | card | rotate | 6.4184 → -0.0092 deg | 67 | 700 | hidden start, extrapolated from frame 2.0 | spring/back +13.8% | d10.77 k101.8 rmse 1.6202 | SPRING_CRITICALLY_DAMPED (rmse 0.0827) | video_track + easing.ts → **spring** |

Rows marked `use: spring` overshoot or fit a Remotion spring better than any bezier.
The V2 token is the nearest Pillar 2 name (DS-1 naming); the fitted curve is what the clone uses for cloned rows.

## Remotion (frames at the reference fps; transfer.tsx rescales to the composition fps)
```ts
const card_scale_1 = interpolate(spring({frame: frame - -2.57, fps, config: {damping: 15.94, stiffness: 131.5, mass: 1}}), [0, 1], [-0.3862, 1.0035]);
const card_translateY_1 = interpolate(spring({frame: frame - -0.5, fps, config: {damping: 18.34, stiffness: 156.3, mass: 1}}), [0, 1], [193.0328, -0.773]);
const card_opacity_1 = interpolate(spring({frame: frame - -1.0, fps, config: {damping: 23.63, stiffness: 86.6, mass: 1}}), [0, 1], [0.0, 0.969]);
const card_rotate_1 = interpolate(spring({frame: frame - 2.0, fps, config: {damping: 10.77, stiffness: 101.8, mass: 1}}), [0, 1], [6.4184, -0.0092]);
```

## Style facts needed for the motion
?

## Additions (mixed only)
–
