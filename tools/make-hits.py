#!/usr/bin/env python3
"""Builds the hit sounds in public/hits from recordings of real things and a few computed layers.

    python3 tools/make-hits.py path/to/VCSL public/hits

The recordings (slapstick, claps, snare drum, hi-hat, cabasa, brake drum) are from the Versilian Community Sample
Library, https://github.com/sgossner/VCSL, which is CC0. Nothing here comes from another game.
In every file the hit is LEAD seconds after the start, so that the game can put it on the beat.
Needs numpy, scipy and ffmpeg.
"""
import os
import subprocess
import sys

import numpy as np
from scipy import signal
from scipy.interpolate import PchipInterpolator
from scipy.io import wavfile

R = 44100
LEAD = 0.006
SRC, OUT = sys.argv[1], sys.argv[2]
I = 'Idiophones/Struck Idiophones/'
M = 'Membranophones/Struck Membranophones/'


def rec(path, length=0.6, speed=1.0, after=0.0):
    """A recording from its onset on, both channels, loudest point at 1. speed above 1 is shorter and higher."""
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', os.path.join(SRC, path), '-af', f'asetrate=48000*{speed},aresample={R}' if speed != 1 else 'anull',
                          '-ac', '2', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(float)
    level = np.abs(x).max(1)
    at = max(0, np.argmax(level > level.max() * 0.3) - int(0.0008 * R) + int(after * R))
    x = x[at:at + int(length * R)]
    x = np.pad(x, ((0, int(length * R) - len(x)), (0, 0)))
    x[:20] *= np.linspace(0, 1, 20)[:, None]
    return x / np.abs(x).max()


def cut(x, kind, f, order=2):
    return signal.sosfilt(signal.butter(order, f, kind, fs=R, output='sos'), x, axis=0)


def shape(x, attack, fall, hold=0.0):
    t = np.arange(len(x)) / R
    e = np.minimum(1, t / max(attack, 1e-6)) * np.exp(-np.maximum(0, t - hold) / fall)
    return x * e[:, None]


def fallen(x, f0, f1, fall, q):
    """A band pass whose frequency falls: a blade going through and out."""
    y = np.zeros_like(x)
    lp, bp = np.zeros(2), np.zeros(2)
    for i in range(len(x)):
        f = f1 + (f0 - f1) * np.exp(-i / R / fall)
        k = 2 * np.sin(np.pi * min(f, R / 7) / R)
        lp += k * bp
        bp += k * (x[i] - lp - bp / q)
        y[i] = bp
    return y


def thump(f0, f1, bend, fall, length=0.4):
    t = np.arange(int(length * R)) / R
    f = f1 + (f0 - f1) * np.exp(-t / bend)
    y = np.sin(2 * np.pi * np.cumsum(f) / R) * np.exp(-t / fall) * np.minimum(1, t / 0.0008)
    return np.stack([y, y], 1)


def room(x, dice, fall, dark, wet, late=0.007):
    """The hall's answer, different for each ear, losing its treble as it goes."""
    n = int(fall * 7 * R)
    t = np.arange(n) / R
    out = np.zeros((len(x) + n, 2))
    for c in range(2):
        ir = dice.normal(size=n)
        a = signal.sosfilt(signal.butter(1, dark, 'low', fs=R, output='sos'), ir) * np.exp(-t / fall)
        a[:int(late * R)] = 0
        a /= np.sqrt((a ** 2).sum())
        y = signal.fftconvolve(cut(x[:, c], 'high', 260), a)
        out[:len(y), c] += y[:len(out)]
    out[:len(x)] = out[:len(x)] * wet + x
    out[len(x):] *= wet
    return out


def mix(*parts):
    n = max(len(p) for p, _ in parts)
    y = np.zeros((n, 2))
    for p, g in parts:
        y[:len(p)] += p * g
    return y


def finish(x, drive, length):
    x = np.tanh(x * drive) / np.tanh(drive)
    x = x[:int(length * R)]
    n = len(x)
    x[-n // 3:] *= np.linspace(1, 0, n - (n - n // 3))[-len(x[-n // 3:]):, None] ** 1.5
    # Every one as loud as the others, as a phone's speaker plays it: without what lies under 400 Hz
    heard = cut(x[:int(0.15 * R)], 'high', 400)
    x *= 0.13 / np.sqrt((heard ** 2).mean())
    x = np.concatenate([np.zeros((int(LEAD * R), 2)), x])
    return np.tanh(x * 0.9) / 0.9 if np.abs(x).max() > 0.95 else x


# Slice is not a hit on something but a short roar: noise in every band at once, wide, with no click at its front.
# A block that breaks in two sounds like that, a clap or a crack doesn't. What makes it a cut and not static is how
# each band moves, so that is what is written down here: dB at these times (ms), one line for each band.
AT = [0, 5, 14, 60, 150, 300, 600]
ROAR = {
    (30, 75): [-33, -30, -27, -22, -21, -23, -44],
    (75, 150): [-25, -20, -16, -14, -18, -25, -46],
    (150, 300): [-23, -19, -17, -19, -24, -33, -53],
    (300, 600): [-26, -23, -23, -27, -31, -39, -56],
    (600, 1200): [-24, -20.5, -21, -26, -31, -39, -56],
    (1200, 2400): [-25, -21, -22, -27, -32, -40, -56],
    (2400, 4800): [-23, -19, -18.5, -23, -29, -36, -54],
    (4800, 9600): [-20, -16.5, -16, -22, -29, -37, -56],
    (9600, 18000): [-25, -20.5, -20, -25, -35, -44, -62],
}


def debris(d, length):
    """Hundreds of splinters: scraps of claps, slapstick and cabasa thrown over each other until they're a texture."""
    n = int(length * R)
    y = np.zeros((n, 2))
    pile = [rec(I + f, 0.12, v) for f in ('Claps/Clap_rr1.wav', 'Claps/Clap_rr5.wav', 'Slapstick/slapstick_rr2.wav', 'Cabasa/Cabasa1_Rub_v2_rr1_Mid.wav') for v in (0.8, 1.25)]
    for _ in range(int(length * 900)):
        s = pile[d.integers(len(pile))]
        a, m = d.integers(0, int(0.09 * R)), int(d.uniform(0.006, 0.02) * R)
        bit = s[a:a + m] * np.hanning(m)[:, None]
        at, side = d.integers(0, n - m), d.integers(2)
        y[at:at + m, side] += bit[:, d.integers(2)] * d.choice([-1, 1]) / (np.sqrt((bit ** 2).mean()) + 1e-3)
    return y / np.sqrt((y ** 2).mean())


def slice_(n):
    d = np.random.default_rng(70 + n)
    length = 0.6
    t = np.arange(int(length * R)) * 1000 / R
    noise = d.normal(size=(len(t), 2))
    noise = noise * 0.8 + debris(d, length) * 0.6
    both = d.normal(size=(len(t), 1)) # the bottom is in the middle, or one speaker would cancel the other
    x = np.zeros_like(noise)
    for (lo, hi), level in ROAR.items():
        grain = both + noise * 0.4 if hi <= 300 else noise
        band = signal.sosfiltfilt(signal.butter(2, [lo, hi], 'band', fs=R, output='sos'), np.pad(grain, ((2000, 2000), (0, 0))), axis=0)[2000:-2000]
        band /= np.sqrt((band.mean(1) ** 2).mean())
        curve = PchipInterpolator(AT, level)(t) + d.normal() * 1.8
        x += band * (10 ** (curve / 20))[:, None]
    x[:40] *= np.linspace(0, 1, 40)[:, None]
    return finish(x, 0.6, length)


def snap(n):
    d = np.random.default_rng(60 + n)
    p = [1, 1.04, 0.965, 1.02, 0.985][n]
    claps = cut(rec(I + f'Claps/Clap_rr{[1, 5, 6, 2, 4][n]}.wav', 0.3, 1.0 * p), 'high', 500)
    solo = rec(I + f'Claps/SoloClap_vl{4 - n % 2}.wav', 0.2, 0.86 * p)
    drum = rec(M + f'Snare Drum, Modern 3/Snare4_rimshot_v4_rr{n % 2 + 1}_Mid.wav', 0.25, 0.9 * p)
    crack = cut(rec(I + f'Slapstick/slapstick_rr{n % 3 + 1}.wav', 0.2, 0.9 * p), 'high', 2500)
    x = mix((shape(claps, 0, 0.05, 0.02), 0.85), (shape(solo, 0, 0.03), 0.8), (shape(drum, 0, 0.04, 0.01), 0.45), (shape(crack, 0, 0.03), 0.7), (thump(210 * p, 84, 0.012, 0.03), 0.24))
    return finish(room(x, d, 0.05, 6500, 0.3, 0.004), 1.7, 0.34)


def spark(n):
    d = np.random.default_rng(80 + n)
    p = [1, 1.06, 0.95, 1.03, 0.975][n]
    t = np.arange(int(0.5 * R)) / R
    two = lambda y: np.stack([y, y], 1)
    f = 260 * p + 2900 * p * np.exp(-t / 0.016)
    zap = two(np.sin(2 * np.pi * np.cumsum(f) / R + 1.6 * np.exp(-t / 0.03) * np.sin(2 * np.pi * 1.5 * np.cumsum(f) / R)) * np.exp(-t / 0.03))
    # The hum of a blade breaking up: noise that is chopped a hundred times a second
    saw = 1 - (t * 104 * p) % 1
    hum = d.normal(size=(len(t), 2)) * (0.25 + 0.75 * saw[:, None] ** 3)
    hum = fallen(hum, 6500 * p, 2400 * p, 0.09, 1.3)
    hum = shape(hum / np.abs(hum).max(), 0.002, 0.075, 0.015)
    ring = cut(rec(I + 'Brake Drum/BrakeDrum1_Hammer_v3_rr1_Mid.wav', 0.4, 1.35 * p), 'high', 900)
    crack = cut(rec(I + f'Slapstick/slapstick_rr{n % 3 + 1}.wav', 0.2, 1.1 * p), 'high', 1500)
    x = mix((zap, 0.6), (hum, 1.5), (shape(ring, 0, 0.05), 0.22), (shape(crack, 0, 0.025), 0.8), (thump(150 * p, 55, 0.022, 0.055), 0.32))
    return finish(room(x, d, 0.12, 6000, 0.38), 1.5, 0.6)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for name, make, count in (('slice', slice_, 10), ('snap', snap, 5), ('spark', spark, 5)):
        for n in range(count):
            wavfile.write(os.path.join(OUT, f'{name}{n + 1}.wav'), R, np.round(np.clip(make(n), -1, 1) * 32767).astype(np.int16))
        print(name)
