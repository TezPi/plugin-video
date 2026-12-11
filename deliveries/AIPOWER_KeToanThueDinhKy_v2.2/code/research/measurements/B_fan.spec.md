# B_fan motion spec

Target: /root/.claude/uploads/e770cd3d-158f-5192-99af-97d79a0e8e78/4ff18a7d-1794196454589_565168750242078752_1638721180733856586.mp4 (5.3s, 1.00s)   Fps: 30   Frame: [960, 540]
Destination: <Remotion composition> (Remotion; apply with motion-transfer/assets/remotion/transfer.tsx)
Fidelity: motion
Reference capture: .reanimate/B_fan/ref (transfer.py analyze)

## Structure (static)
| element | role | box at anchor (x,y,w,h) | anchor |
|---|---|---|---|
| stack | ? | 200, 190, 560, 150 | end |

## Timeline (t=0 is the first analysed frame)
| # | element | property | from → to | start ms | duration ms | easing (fitted) | family | spring fit | V2 token | source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | stack | scale | -14.1416 → 0.999 × | -33 | 933 | hidden start, extrapolated from frame -1.0 | out | d37.77 k174.1 rmse 0.0049 | SPRING_CRITICALLY_DAMPED (rmse 0.0163) | video_track + easing.ts → **spring** |
| 2 | stack | translateX | -42972.2258 → -0.246 px | -33 | 800 | hidden start, extrapolated from frame -1.0 | out | d58.3 k370.1 rmse 0.4372 | SPRING_IOS_SHEET (rmse 0.0174) | video_track + easing.ts → **spring** |
| 3 | stack | opacity | 0.436 → 0.367  | 0 | 133 | cubic-bezier(1.0, 0.0, 0.227, 0.0) rmse 0.3569 (≈easeInCubic) | in | d58.37 k1866.8 rmse 0.3565 | FAST_EXIT_80_20 (rmse 0.3813) | video_track + easing.ts → **bezier** |
| 4 | stack | rotate | 63951.2363 → 0.0373 deg | 133 | 567 | hidden start, extrapolated from frame 4.95 | out | d143.2 k1670.7 rmse 0.0775 | SPRING_SNAPPY_UI (rmse 0.0794) | video_track + easing.ts → **spring** |
| 5 | stack | opacity | 0.341 → 0.974  | 400 | 367 | cubic-bezier(0.258, 0.0, 0.202, 0.824) rmse 0.006 (≈ease-out) | in-out | d31.31 k243.9 rmse 0.0116 | yCurve (rmse 0.0435) | video_track + easing.ts → **bezier** |
| 6 | stack | translateY | 4.4968 → 0.58 px | 467 | 333 | hidden start, extrapolated from frame 14.0 | out | d42.49 k179.5 rmse 0.2301 | SPRING_CRITICALLY_DAMPED (rmse 0.0126) | video_track + easing.ts → **spring** |

Rows marked `use: spring` overshoot or fit a Remotion spring better than any bezier.
The V2 token is the nearest Pillar 2 name (DS-1 naming); the fitted curve is what the clone uses for cloned rows.

## Remotion (frames at the reference fps; transfer.tsx rescales to the composition fps)
```ts
const stack_scale_1 = interpolate(spring({frame: frame - -1.0, fps, config: {damping: 37.77, stiffness: 174.1, mass: 1}}), [0, 1], [-14.1416, 0.999]);
const stack_translateX_1 = interpolate(spring({frame: frame - -1.0, fps, config: {damping: 58.3, stiffness: 370.1, mass: 1}}), [0, 1], [-42972.2258, -0.246]);
const stack_opacity_1 = interpolate(frame, [0, 4], [0.436, 0.367], {easing: Easing.bezier(1.0, 0.0, 0.227, 0.0), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const stack_rotate_1 = interpolate(spring({frame: frame - 4.95, fps, config: {damping: 143.2, stiffness: 1670.7, mass: 1}}), [0, 1], [63951.2363, 0.0373]);
const stack_opacity_2 = interpolate(frame, [12, 23], [0.341, 0.974], {easing: Easing.bezier(0.258, 0.0, 0.202, 0.824), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const stack_translateY_1 = interpolate(spring({frame: frame - 14.0, fps, config: {damping: 42.49, stiffness: 179.5, mass: 1}}), [0, 1], [4.4968, 0.58]);
```

## Style facts needed for the motion
?

## Additions (mixed only)
–
