# r2_logo_pull motion spec

Target: /root/.claude/uploads/3721e201-4f28-5eac-bc04-0b6d9b1f3d3b/51a21525-2aOboRK6uBv12gzbTSee4H17GQ7R8ad37DDYpVvE.mp4 (0.0s, 0.50s)   Fps: 30   Frame: [960, 540]
Destination: AIPOWER v3 Remotion 1920x1080@30 (Remotion; apply with motion-transfer/assets/remotion/transfer.tsx)
Fidelity: mixed
Reference capture: .reanimate/r2_logo_pull/ref (transfer.py analyze)

## Structure (static)
| element | role | box at anchor (x,y,w,h) | anchor |
|---|---|---|---|
| logo | ? | 319, 217, 326, 102 | start |

## Timeline (t=0 is the first analysed frame)
| # | element | property | from → to | start ms | duration ms | easing (fitted) | family | spring fit | V2 token | source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | logo | opacity | there-and-back, peak 0.0 | 0 | 167 | – | – | – | – | video_track |

Rows marked `use: spring` overshoot or fit a Remotion spring better than any bezier.
The V2 token is the nearest Pillar 2 name (DS-1 naming); the fitted curve is what the clone uses for cloned rows.

## Remotion (frames at the reference fps; transfer.tsx rescales to the composition fps)
```ts
// logo_opacity_1: there-and-back to 0.0 between frames 0–5; keyframe it from the track
```

## Style facts needed for the motion
?

## Additions (mixed only)
–
