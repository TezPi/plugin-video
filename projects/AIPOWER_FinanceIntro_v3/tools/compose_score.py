"""Original music bed for the v3 film, synthesised from scratch (no samples) and scored to the cut.

Key: A major (major-first loops), F# minor colour for the hook and the problem beats (the tonal SFX sit in A major:
chime E/G#, confirm D/A, select A, pops C#/D). 120 BPM, a syncopated hook with a dotted-8th echo, every section starts on its scene's first frame.
Ducked under the VO (look-ahead 120 ms, -7 dB) and levelled 13 dB under the speech.

Usage (from the project folder): python3 tools/compose_score.py  ->  assets/music/score.wav
"""
import json
import wave

import numpy as np
from scipy.signal import butter, oaconvolve, resample_poly, sosfilt

SR = 48000
BPM = 120  # round 6: brighter and faster (was 100)
BEAT = 60 / BPM
BAR = 4 * BEAT
rng = np.random.default_rng(7)

tl = json.load(open('remotion/src/timeline.json'))
R = {int(k): v for k, v in tl['rows'].items()}
TOTAL = tl['durationInFrames'] / 30
N = int(TOTAL * SR) + 1
s = lambda row, lead=0: (R[row]['from'] - lead) / 30  # scene start in seconds

# sections: (start, end, kind)
# script v2: four problems; the close (rows 33-37) follows row 26 directly
# row 27 (the client wall) rides the outro's full groove, between rows 36 and 37; every cut here is on the 15-frame beat grid (build_timeline LOCK)
cuts = [0, s(4, 8), s(5), s(6), s(10), s(11), s(15), s(16), s(21), s(22), s(33), s(34), s(36), TOTAL]
kinds = ['hook', 'brand', 'problem', 'groove1', 'problem', 'groove2', 'problem', 'groove2', 'problem', 'groove3', 'groove4', 'lift', 'outro']
SECTIONS = list(zip(cuts[:-1], cuts[1:], kinds))
for a, k in zip(cuts[1:-1], kinds[1:]):
    beats = (a - cuts[1]) / BEAT
    assert abs(beats - round(beats)) < 1e-6, f'section {k} at {a:.3f} s is off the beat grid'

mtof = lambda m: 440.0 * 2 ** ((m - 69) / 12)
# chords: (bass midi, pad voicing)
CH = {
    'F#m9': (42, [57, 61, 64, 68]),
    'Dmaj9': (38, [57, 61, 64, 66]),
    'Aadd9': (45, [57, 61, 64, 71]),
    'Esus': (40, [57, 59, 64, 69]),
    'E': (40, [56, 59, 64, 68]),
    'Bm7': (35, [57, 62, 66, 69]),
    'C#m7': (37, [56, 61, 64, 68]),
}
CH['A'] = (45, [57, 61, 64, 69])
# major-first loops (I-V-vi-IV and vi-IV-I-V) instead of starting on the minor
GROOVE = ['A', 'E', 'F#m9', 'Dmaj9']
GROOVE_B = ['F#m9', 'Dmaj9', 'A', 'E']

# ---------------- buses ----------------
L = lambda: np.zeros((N, 2))
pad_bus, arp_bus, bass_bus, drum_bus, fx_bus = L(), L(), L(), L(), L()


def put(bus, t0, sig, pan=0.0):
    i0 = int(t0 * SR)
    if i0 >= N:
        return
    if i0 < 0:
        sig = sig[-i0:]
        i0 = 0
    n = min(len(sig), N - i0)
    a = (pan + 1) * np.pi / 4
    if sig.ndim == 1:
        bus[i0:i0 + n, 0] += sig[:n] * np.cos(a)
        bus[i0:i0 + n, 1] += sig[:n] * np.sin(a)
    else:
        bus[i0:i0 + n] += sig[:n]


def env_adsr(n, a, r, sustain_n):
    e = np.ones(n)
    na, nr = int(a * SR), int(r * SR)
    e[:na] = np.linspace(0, 1, na) ** 1.5
    if sustain_n + nr <= n:
        e[sustain_n:sustain_n + nr] *= np.cos(np.linspace(0, np.pi / 2, nr)) ** 2
        e[sustain_n + nr:] = 0
    return e


_tables = {}


def table(f, cut=2600, roll=5.0):
    nh = max(1, int(cut / f))
    key = (nh, roll)
    if key not in _tables:
        k = np.arange(8192) / 8192
        _tables[key] = sum((1 / h) * np.exp(-(h - 1) / roll) * np.sin(2 * np.pi * h * k) for h in range(1, nh + 1))
    return _tables[key]


def osc(f, n, cut=2600, roll=5.0, phase=None):
    tb = table(f, cut, roll)
    ph = rng.random() if phase is None else phase
    idx = ((f * np.arange(n) / SR + ph) * 8192).astype(np.int64) % 8192
    return tb[idx]


def pad_chord(t0, dur, name, gain=1.0, bright=1.0):
    _, notes = CH[name]
    n = int((dur + 1.4) * SR)
    e = env_adsr(n, 0.5, 1.4, int(dur * SR))
    for j, m in enumerate(notes):
        for cents, pan in ((-7, -0.55), (7, 0.55)):
            f = mtof(m) * 2 ** (cents / 1200)
            sig = osc(f, n, cut=2200 * bright, roll=4 + 2 * bright) * e * 0.05 * gain
            put(pad_bus, t0, sig, pan * (0.6 + 0.1 * j))


def pluck(t0, m, gain=1.0, pan=0.0, decay=1.0):
    f = mtof(m)
    n = int(0.9 * decay * SR)
    t = np.arange(n) / SR
    sig = np.zeros(n)
    for h in range(1, 9):
        if f * h > 9000:
            break
        sig += (1 / h ** 1.3) * np.exp(-t * (4 + 2.2 * h) / decay) * np.sin(2 * np.pi * f * h * t + rng.random())
    sig *= np.minimum(1, t / 0.003)
    put(arp_bus, t0, sig * 0.11 * gain, pan)


def bass(t0, dur, m, gain=1.0):
    f = mtof(m)
    n = int((dur + 0.3) * SR)
    t = np.arange(n) / SR
    e = env_adsr(n, 0.04, 0.3, int(dur * SR))
    sig = (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t) + 0.08 * np.sin(6 * np.pi * f * t)) * e * 0.16 * gain
    put(bass_bus, t0, sig)


KICKS = []


def kick(t0, gain=1.0):
    n = int(0.45 * SR)
    t = np.arange(n) / SR
    f = 46 + 70 * np.exp(-t / 0.035)
    ph = 2 * np.pi * np.cumsum(f) / SR
    sig = (np.sin(ph) * np.exp(-t / 0.16) + 0.08 * np.exp(-t / 0.004) * rng.standard_normal(n)) * np.minimum(1, t / 0.001)
    put(drum_bus, t0, sig * 0.32 * gain)
    KICKS.append(t0)


_hp = butter(4, 7500, 'hp', fs=SR, output='sos')
_bp = butter(2, [1400, 4200], 'bp', fs=SR, output='sos')


def hat(t0, gain=1.0, pan=0.25):
    n = int(0.09 * SR)
    t = np.arange(n) / SR
    sig = sosfilt(_hp, rng.standard_normal(n)) * np.exp(-t / 0.022) * np.minimum(1, t / 0.0012)  # 1 ms onset: no broadband click
    put(drum_bus, t0, sig * 0.05 * gain, pan)


def snap(t0, gain=1.0):
    n = int(0.2 * SR)
    t = np.arange(n) / SR
    sig = sosfilt(_bp, rng.standard_normal(n)) * (np.exp(-t / 0.035) + 0.3 * np.exp(-t / 0.09)) * np.minimum(1, t / 0.0015)
    put(drum_bus, t0, sig * 0.09 * gain, -0.15)


def drone(t0, t1, gain=1.0):
    n = int((t1 - t0 + 1.2) * SR)
    t = np.arange(n) / SR
    e = np.minimum(1, t / 0.35) * np.clip((t1 - t0 + 1.2 - t) / 1.2, 0, 1)
    lfo = 0.8 + 0.2 * np.sin(2 * np.pi * 0.35 * t)
    low = (np.sin(2 * np.pi * mtof(30) * t) + 0.5 * np.sin(2 * np.pi * mtof(42) * t + 0.3) + 0.18 * osc(mtof(54), n, cut=900, roll=3)) * 0.16
    # a faint high cluster (C# against D) beats slowly: unease, not alarm
    hi = (np.sin(2 * np.pi * mtof(85) * t) + np.sin(2 * np.pi * mtof(86) * t + 1.0)) * 0.012 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.25 * t))
    sig = (low + hi) * e * lfo * gain
    put(pad_bus, t0, np.stack([sig * 0.95, sig], 1))


def swell(t_end, name, dur=1.4, gain=1.0):
    """reverse swell of the next chord, landing on t_end"""
    _, notes = CH[name]
    n = int(dur * SR)
    t = np.arange(n) / SR
    sig = sum(osc(mtof(m + 12), n, cut=4000, roll=6) for m in notes) * np.exp(-(dur - t) * 0) * 0.02
    sig *= (t / dur) ** 2.6
    put(fx_bus, t_end - dur, np.stack([sig, sig[::-1] * 0 + sig], 1) * gain)


def riser(t_end, dur=2.0, gain=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    noise = sosfilt(butter(2, 600, 'hp', fs=SR, output='sos'), rng.standard_normal(n))
    sweep = np.sin(2 * np.pi * np.cumsum(220 * 2 ** (2 * t / dur)) / SR)
    sig = (noise * 0.035 + sweep * 0.02) * (t / dur) ** 3
    put(fx_bus, t_end - dur, sig * gain, 0.0)


def heartbeat(t0, t1, gain=1.0):
    t = t0 + 0.2
    while t < t1 - 0.3:
        kick(t, 0.55 * gain)
        kick(t + 0.24, 0.35 * gain)
        t += 2 * BEAT


# ---------------- extra voices for the upbeat arrangement ----------------
lead_bus = L()


def lead(t0, m, gain=1.0, pan=0.0):
    """bright pluck with a dotted-8th echo: the hook voice"""
    f = mtof(m)
    n = int(0.55 * SR)
    t = np.arange(n) / SR
    sig = sum((1 / h ** 1.1) * np.exp(-t * (6 + 3 * h)) * np.sin(2 * np.pi * f * h * t) for h in range(1, 7) if f * h < 9000)
    sig = sig * np.minimum(1, t / 0.002) * 0.09 * gain
    put(lead_bus, t0, sig, pan)
    put(lead_bus, t0 + 0.75 * BEAT, sig * 0.32, -pan - 0.3)
    put(lead_bus, t0 + 1.5 * BEAT, sig * 0.12, pan + 0.3)


def stab(t0, name, gain=1.0):
    """short off-beat chord hit (house-piano bounce)"""
    _, notes = CH[name]
    n = int(0.22 * SR)
    t = np.arange(n) / SR
    env = np.minimum(1, t / 0.003) * np.exp(-t / 0.07)
    sig = sum(osc(mtof(m + 12), n, cut=3200, roll=3) for m in notes[1:]) * env * 0.022 * gain
    put(arp_bus, t0, sig, 0.15)


def bass8(t0, dur, m, gain=1.0):
    """8th-note bass, root and octave alternating"""
    k = 0
    t = t0
    while t < t0 + dur - 0.05:
        bass(t, BEAT / 2 * 0.62, m + (12 if k % 2 else 0), gain * (0.8 if k % 2 else 1.0))
        t += BEAT / 2
        k += 1


def clap(t0, gain=1.0):
    n = int(0.25 * SR)
    t = np.arange(n) / SR
    noise = sosfilt(_bp, rng.standard_normal(n))
    env = sum(np.exp(-np.maximum(0, t - d) / 0.012) * (t >= d) for d in (0, 0.011, 0.022)) * 0.5 + 0.6 * np.exp(-np.maximum(0, t - 0.03) / 0.08) * (t >= 0.03)
    put(drum_bus, t0, noise * env * np.minimum(1, t / 0.001) * 0.11 * gain, -0.1)


def ohat(t0, gain=1.0):
    n = int(0.3 * SR)
    t = np.arange(n) / SR
    sig = sosfilt(_hp, rng.standard_normal(n)) * np.exp(-t / 0.11) * np.minimum(1, t / 0.0012)
    put(drum_bus, t0, sig * 0.05 * gain, 0.3)


# the hook: one syncopated figure per chord (16th grid), all chord tones
HOOK = {
    'A': [(0, 76), (3, 78), (6, 76), (8, 73), (10, 76), (12, 81)],
    'E': [(0, 80), (3, 76), (6, 71), (8, 76), (10, 80), (12, 83)],
    'F#m9': [(0, 81), (3, 78), (6, 73), (8, 78), (10, 81), (12, 85)],
    'Dmaj9': [(0, 78), (3, 81), (6, 76), (8, 74), (10, 73), (12, 76)],
    'C#m7': [(0, 76), (3, 80), (6, 73), (8, 76), (10, 80), (12, 83)],
}


# ---------------- arrangement ----------------
def groove(t0, t1, prog, lvl, hook=1.0, sparse=False):
    """lvl 2: kick 1+3 & the and-of-2, clap 2/4, off-beat hats; 3: four-on-the-floor + shaker; 4: + open hats and stabs everywhere"""
    nb = int(np.ceil((t1 - t0) / BAR))
    for b in range(nb):
        tb = t0 + b * BAR
        if tb >= t1 - 0.05:
            break
        name = prog[b % len(prog)]
        bdur = min(BAR, t1 - tb + 0.05)
        pad_chord(tb, bdur, name, gain=0.7)
        bm, notes = CH[name]
        bass8(tb, bdur, bm, 0.85)
        for i in range(4):
            ts = tb + i * BEAT + BEAT / 2
            if ts < t1 - 0.1:
                stab(ts, name, 1.0 if lvl >= 3 else 0.7)
        if hook > 0:
            for pos, m in HOOK.get(name, HOOK['A']):
                if sparse and pos not in (0, 6, 12):
                    continue
                tl = tb + pos * BEAT / 4
                if tl < t1 - 0.15:
                    lead(tl, m, hook, pan=0.25 if pos % 2 else -0.25)
        kicks = [0, 1, 2, 3] if lvl >= 3 else [0, 1.5, 2]
        for kb in kicks:
            if tb + kb * BEAT < t1 - 0.1:
                kick(tb + kb * BEAT, 0.95)
        for kb in (1, 3):
            if tb + kb * BEAT < t1 - 0.1:
                clap(tb + kb * BEAT, 0.9)
        for i in range(4):
            th = tb + i * BEAT + BEAT / 2
            if th < t1 - 0.05:
                (ohat if lvl >= 4 and i == 3 else hat)(th, 0.9)
        if lvl >= 3:
            for i in range(16):
                th = tb + i * BEAT / 4
                if i % 2 and th < t1 - 0.05:
                    hat(th, 0.32, -0.3)


def pulse(t0, t1, gain=1.0, ramp=False):
    """problem / hook bed: the beat keeps going, low and filtered (no melody)"""
    t = t0
    while t < t1 - 0.1:
        g = gain * (0.45 + 0.55 * (t - t0) / max(0.1, t1 - t0) if ramp else 1.0)
        kick(t, 0.55 * g)
        bass(t + BEAT / 2, BEAT / 2 * 0.6, 42, 0.5 * g)
        t += BEAT


for (t0, t1, k) in SECTIONS:
    if k == 'hook':
        drone(t0, t1, 0.8)
        pulse(t0 + 0.4 + (t1 - t0 - 0.4) % BEAT, t1 - 0.2, 0.9, ramp=True)  # counts back from the brand card
        for i in range(int((t1 - t0 - 1.0) / (BEAT / 4))):
            ta = t0 + 1.0 + i * BEAT / 4
            pluck(ta, [66, 69, 73, 76][i % 4], gain=0.25 + 0.35 * i / ((t1 - t0) / (BEAT / 4)), pan=0.4 * np.sin(i), decay=0.5)
        riser(t1, 2.0, 1.1)
        swell(t1, 'A', 1.2, 1.2)
    elif k == 'brand':
        groove(t0, t1, ['A', 'E', 'F#m9', 'Dmaj9'], 3, hook=1.1)
    elif k == 'problem':
        drone(t0, t1, 0.8)
        pulse(t0, t1, 0.7)
        swell(t1, GROOVE[0], 0.9, 0.8)
    elif k.startswith('groove'):
        lvl = {1: 2, 2: 3, 3: 3, 4: 4}[int(k[-1])]
        groove(t0, t1, GROOVE if int(k[-1]) % 2 else GROOVE_B, lvl, hook=0.8, sparse=int(k[-1]) < 3)
    elif k == 'lift':
        groove(t0, t1, ['Dmaj9', 'E', 'C#m7', 'F#m9'], 4, hook=1.0)
        riser(t1, 2.0, 1.2)
        swell(t1, 'A', 1.4, 1.3)
    elif k == 'outro':
        # the values ride the full groove; under the CTA it thins to stabs and the hook, then lands on A
        cta = R[37]['from'] / 30
        groove(t0, cta, ['A', 'E', 'F#m9', 'Dmaj9'], 4, hook=1.0)
        last = cta + np.floor((t1 - 2.4 - cta) / BEAT) * BEAT  # the closing chord lands on a beat
        groove(cta, last, ['Dmaj9', 'E', 'A', 'A'], 2, hook=0.7, sparse=True)
        pad_chord(last, 2.2, 'A', gain=1.1, bright=1.3)
        bass(last, 2.0, 45, 0.9)
        kick(last, 0.9)

# ---------------- mix ----------------
# kick pumps the pad and bass a little (sidechain feel)
pump = np.ones(N)
for tk in KICKS:
    i0 = int(tk * SR)
    n = min(int(0.3 * SR), N - i0)
    if n > 0:
        pump[i0:i0 + n] *= 1 - 0.32 * np.exp(-np.arange(n) / (0.08 * SR))
pad_bus *= pump[:, None]
bass_bus *= pump[:, None]

# stereo reverb on pad / arp / fx
ir_n = int(2.4 * SR)
ti = np.arange(ir_n) / SR
irL = rng.standard_normal(ir_n) * np.exp(-ti / 0.62)
irR = rng.standard_normal(ir_n) * np.exp(-ti / 0.62)
irL[:int(0.012 * SR)] = 0
irR[:int(0.017 * SR)] = 0
irL /= np.sqrt((irL ** 2).sum())
irR /= np.sqrt((irR ** 2).sum())
send = pad_bus * 0.5 + arp_bus * 0.5 + fx_bus * 0.4 + lead_bus * 0.35
lp = butter(2, 6000, 'lp', fs=SR, output='sos')
wet = np.stack([oaconvolve(sosfilt(lp, send[:, 0]), irL)[:N], oaconvolve(sosfilt(lp, send[:, 1]), irR)[:N]], 1)
mix = pad_bus + arp_bus + bass_bus + drum_bus + fx_bus + lead_bus + wet * 0.5

# gentle tilt: keep the top end out of the SFX's way
mix = np.stack([sosfilt(butter(1, 9000, 'lp', fs=SR, output='sos'), mix[:, c]) for c in range(2)], 1)

# ---------------- duck under the VO ----------------
vo = np.zeros(N)
for c in tl['clips']:
    w = wave.open(f"assets/{c['file']}")
    d = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768
    if w.getnchannels() > 1:
        d = d.reshape(-1, w.getnchannels()).mean(1)
    d = resample_poly(d, SR, w.getframerate())
    i0 = int(c['from'] / 30 * SR)
    n = min(len(d), N - i0)
    vo[i0:i0 + n] += d[:n]
win = int(0.03 * SR)
rms = np.sqrt(np.convolve(vo ** 2, np.ones(win) / win, 'same') + 1e-12)
db = 20 * np.log10(rms)
speech = db > db.max() - 32
# look-ahead 120 ms, hold 250 ms, then smooth
pre, post = int(0.12 * SR), int(0.25 * SR)
m = np.convolve(speech.astype(float), np.ones(pre + post), 'full')[post:post + N] > 0
sm = int(0.16 * SR)
m = np.convolve(m.astype(float), np.hanning(sm) / np.hanning(sm).sum(), 'same')
DUCK = 7.0
mix *= (10 ** (-DUCK * m / 20))[:, None]

# level: speech-region music RMS sits 13 dB under the speech RMS
vo_rms = np.sqrt((vo[speech] ** 2).mean())
mu_rms = np.sqrt((mix[speech] ** 2).mean())
mix *= (vo_rms * 10 ** (-13 / 20)) / mu_rms
# fade in/out, soft peak control
fi, fo = int(0.6 * SR), int(2.2 * SR)
mix[:fi] *= np.linspace(0, 1, fi)[:, None]
mix[-fo:] *= np.cos(np.linspace(0, np.pi / 2, fo))[:, None] ** 2
pk = np.abs(mix).max()
if pk > 0.5:
    mix = 0.5 * np.tanh(mix / 0.5)
out = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
import os
os.makedirs('assets/music', exist_ok=True)
w = wave.open('assets/music/score.wav', 'wb')
w.setnchannels(2)
w.setsampwidth(2)
w.setframerate(SR)
w.writeframes(out.tobytes())
w.close()
print(f"score.wav {N / SR:.2f} s, peak {np.abs(mix).max():.3f}, sections:")
for t0, t1, k in SECTIONS:
    print(f"  {t0:7.2f}-{t1:7.2f}  {k}")
