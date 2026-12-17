# r1_floor_dolly motion spec

Target: /root/.claude/uploads/3721e201-4f28-5eac-bc04-0b6d9b1f3d3b/7330a68c-2aOboRK6uBvMw5T10KWMfIPU7oSbNTrj3EkCuFIe.mp4 (0.0s, 1.20s)   Fps: 30   Frame: [960, 540]
Destination: AIPOWER v3 Remotion 1920x1080@30 (Remotion; apply with motion-transfer/assets/remotion/transfer.tsx)
Fidelity: mixed
Reference capture: .reanimate/r1_floor_dolly/ref (transfer.py analyze)

## Structure (static)
| element | role | box at anchor (x,y,w,h) | anchor |
|---|---|---|---|
| camera | picture motion (push/pan/roll) | full frame | start |

## Timeline (t=0 is the first analysed frame)
| # | element | property | from → to | start ms | duration ms | easing (fitted) | family | spring fit | V2 token | source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | camera | scale | 0.9999 → 0.5045 × | 133 | 900 | cubic-bezier(0.136, 0.819, 0.593, 1.18) rmse 0.0039 (≈easeOutQuart) | spring/back +4.3% | d21.51 k89.6 rmse 0.0338 | SPRING_CRITICALLY_DAMPED (rmse 0.0674) | video_track + easing.ts → **spring** |
| 2 | camera | translateX | -0.024 → -7.46 px | 133 | 400 | cubic-bezier(0.486, -0.06, 0.821, 1.162) rmse 0.0298 (≈ease-in) | in-out | d6.0 k45.7 rmse 0.0371 | xCurve (rmse 0.0786) | video_track + easing.ts → **bezier** |
| 3 | camera | translateY | -0.024 → -108.125 px | 133 | 900 | cubic-bezier(0.097, 0.683, 0.828, 1.637) rmse 0.0183 (≈easeOutBack) | spring/back +24.2% | d5.37 k28.4 rmse 0.0673 | SPRING_CRITICALLY_DAMPED (rmse 0.1281) | video_track + easing.ts → **spring** |
| 4 | camera | rotate | -0.0069 → -0.6756 deg | 167 | 400 | cubic-bezier(0.311, -1.5, 0.0, -1.313) rmse 0.1599 (≈easeInCubic) | in | d0.5 k22.9 rmse 0.5642 | EASE_IN_BACK_ANTICIPATION (rmse 0.5438) | video_track + easing.ts → **bezier** |
| 5 | camera | rotate | -0.6547 → 0.6087 deg | 700 | 333 | cubic-bezier(0.321, -1.5, 0.701, -1.5) rmse 0.2464 (≈easeInExpo) | in | d8.42 k1.8 rmse 0.94 | EASE_IN_BACK_ANTICIPATION (rmse 0.8572) | video_track + easing.ts → **bezier** |
| 6 | camera | translateX | -7.665 → 2.167 px | 700 | 333 | cubic-bezier(0.488, -0.232, 0.672, -1.062) rmse 0.024 (≈easeInExpo) | in | d0.5 k14.9 rmse 0.3194 | EASE_IN_BACK_ANTICIPATION (rmse 0.2034) | video_track + easing.ts → **bezier** |

Rows marked `use: spring` overshoot or fit a Remotion spring better than any bezier.
The V2 token is the nearest Pillar 2 name (DS-1 naming); the fitted curve is what the clone uses for cloned rows.

## Remotion (frames at the reference fps; transfer.tsx rescales to the composition fps)
```ts
const camera_scale_1 = interpolate(spring({frame: frame - 2.71, fps, config: {damping: 21.51, stiffness: 89.6, mass: 1}}), [0, 1], [0.9999, 0.5045]);
const camera_translateX_1 = interpolate(frame, [4, 16], [-0.024, -7.46], {easing: Easing.bezier(0.486, -0.06, 0.821, 1.162), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const camera_translateY_1 = interpolate(spring({frame: frame - 2.0, fps, config: {damping: 5.37, stiffness: 28.4, mass: 1}}), [0, 1], [-0.024, -108.125]);
const camera_rotate_1 = interpolate(frame, [5, 17], [-0.0069, -0.6756], {easing: Easing.bezier(0.311, -1.5, 0.0, -1.313), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const camera_rotate_2 = interpolate(frame, [21, 31], [-0.6547, 0.6087], {easing: Easing.bezier(0.321, -1.5, 0.701, -1.5), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const camera_translateX_2 = interpolate(frame, [21, 31], [-7.665, 2.167], {easing: Easing.bezier(0.488, -0.232, 0.672, -1.062), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
```

## Style facts needed for the motion
?

## Additions (mixed only)
–
