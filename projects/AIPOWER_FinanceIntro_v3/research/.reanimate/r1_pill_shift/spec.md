# r1_pill_shift motion spec

Target: /root/.claude/uploads/3721e201-4f28-5eac-bc04-0b6d9b1f3d3b/7330a68c-2aOboRK6uBvMw5T10KWMfIPU7oSbNTrj3EkCuFIe.mp4 (2.95s, 0.75s)   Fps: 30   Frame: [960, 540]
Destination: AIPOWER v3 Remotion 1920x1080@30 (Remotion; apply with motion-transfer/assets/remotion/transfer.tsx)
Fidelity: mixed
Reference capture: .reanimate/r1_pill_shift/ref (transfer.py analyze)

## Structure (static)
| element | role | box at anchor (x,y,w,h) | anchor |
|---|---|---|---|
| pill | ? | 330, 180, 262, 131 | start |

## Timeline (t=0 is the first analysed frame)
| # | element | property | from → to | start ms | duration ms | easing (fitted) | family | spring fit | V2 token | source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | pill | translateX | 0.0 → -231.395 px | 0 | 700 | cubic-bezier(0.645, 0.312, 0.057, 0.971) rmse 0.006 (≈ease) | in-out | d13.61 k72.5 rmse 0.0392 | yCurve (rmse 0.0911) | video_track + easing.ts → **bezier** |
| 2 | pill | opacity | 0.994 → 0.953  | 33 | 333 | cubic-bezier(0.503, 1.0, 0.0, 1.0) rmse 1.1591 (≈easeOutBack) | spring/back +287.8% | d0.5 k181.5 rmse 0.7106 | SPRING_ELASTIC_CARTOON (rmse 0.9793) | video_track + easing.ts → **spring** |
| 3 | pill | scale | 0.9996 → 0.6617 × | 33 | 667 | cubic-bezier(0.601, 0.131, 0.197, 0.871) rmse 0.0009 (≈ease-in-out) | in-out | d10.25 k46.8 rmse 0.0307 | SMOOTH_50_50 (rmse 0.0816) | video_track + easing.ts → **bezier** |
| 4 | pill | translateY | 0.232 → 8.387 px | 100 | 600 | cubic-bezier(0.542, 0.247, 0.104, 0.734) rmse 0.0072 (≈ease-out) | in-out | d17.56 k88.1 rmse 0.0217 | yCurve (rmse 0.0796) | video_track + easing.ts → **bezier** |

Rows marked `use: spring` overshoot or fit a Remotion spring better than any bezier.
The V2 token is the nearest Pillar 2 name (DS-1 naming); the fitted curve is what the clone uses for cloned rows.

## Remotion (frames at the reference fps; transfer.tsx rescales to the composition fps)
```ts
const pill_translateX_1 = interpolate(frame, [0, 21], [0.0, -231.395], {easing: Easing.bezier(0.645, 0.312, 0.057, 0.971), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const pill_opacity_1 = interpolate(spring({frame: frame - 0.99, fps, config: {damping: 0.5, stiffness: 181.5, mass: 1}}), [0, 1], [0.994, 0.953]);
const pill_scale_1 = interpolate(frame, [1, 21], [0.9996, 0.6617], {easing: Easing.bezier(0.601, 0.131, 0.197, 0.871), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const pill_translateY_1 = interpolate(frame, [3, 21], [0.232, 8.387], {easing: Easing.bezier(0.542, 0.247, 0.104, 0.734), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
```

## Style facts needed for the motion
?

## Additions (mixed only)
–
