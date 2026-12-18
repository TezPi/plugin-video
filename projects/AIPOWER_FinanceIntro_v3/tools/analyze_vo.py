"""Speech span and pauses per VO clip -> <dir>/vo_analysis.json. Usage: python3 tools/analyze_vo.py assets/vo_v32"""
import json, sys, wave, glob, os
import numpy as np

def analyze(p, thr_db=-38, min_pause=0.15):
    w = wave.open(p)
    sr = w.getframerate()
    d = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768
    if w.getnchannels() > 1:
        d = d.reshape(-1, w.getnchannels()).mean(1)
    hop = int(0.01 * sr)
    n = len(d) // hop
    rms = np.sqrt((d[:n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12)
    db = 20 * np.log10(rms / rms.max())
    on = db > thr_db
    idx = np.where(on)[0]
    s0, s1 = idx[0] * 0.01, (idx[-1] + 1) * 0.01
    pauses, run = [], None
    for i in range(idx[0], idx[-1] + 1):
        if not on[i] and run is None:
            run = i
        if on[i] and run is not None:
            if (i - run) * 0.01 >= min_pause:
                pauses.append([round(run * 0.01, 3), round(i * 0.01, 3)])
            run = None
    return {'dur': round(len(d) / sr, 3), 'speech_start': round(s0, 3), 'speech_end': round(s1, 3), 'pauses': pauses}

if __name__ == '__main__':
    d = sys.argv[1]
    out = {os.path.basename(p): analyze(p) for p in sorted(glob.glob(os.path.join(d, 'c*.wav')))}
    json.dump(out, open(os.path.join(d, 'vo_analysis.json'), 'w'), indent=1)
    for k, v in out.items():
        print(k, v['dur'], 'speech', v['speech_start'], '-', v['speech_end'], 'pauses', v['pauses'])
