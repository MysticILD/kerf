# The surface of the stone, seamless. Red: the stone with its veins. Green: marks left by the saw. Blue: dirt and damp.
import sys
import numpy as np
from PIL import Image
N = 1024
rng = np.random.default_rng(11)
fx = np.fft.fftfreq(N)[None, :] * N; fy = np.fft.fftfreq(N)[:, None] * N
def noise(power, sx=1.0, sy=1.0, lo=0.0, hi=1e9):
    r = np.hypot(fx * sx, fy * sy); r[0, 0] = 1
    f = np.fft.fft2(rng.standard_normal((N, N))) * r ** -power * (r >= lo) * (r <= hi)
    a = np.real(np.fft.ifft2(f)); a -= a.mean(); return a / a.std()
y, x = np.mgrid[0:N, 0:N] / N
def warp(a, dx, dy):
    ix = (np.arange(N)[None, :] + dx).astype(int) % N; iy = (np.arange(N)[:, None] + dy).astype(int) % N
    return a[iy, ix]
soft, fine = noise(1.9, lo=1), noise(0.7, lo=20)
w1, w2 = noise(2.2), noise(2.2)
stone = 0.60 + 0.022 * soft + 0.028 * fine
# Veins: where a warped field crosses zero
for k, (p, wd, amt) in enumerate([(1.8, 0.055, 0.17), (1.7, 0.03, 0.10), (1.5, 0.02, 0.06)]):
    f = warp(noise(p, sx=1.0, sy=2.4, lo=1), w1 * 26, w2 * 26)
    gate = np.clip(noise(2.0, lo=1) * 0.7 + 0.35, 0, 1)
    stone -= amt * np.exp(-(f / wd) ** 2) * gate + amt * 0.3 * np.exp(-(f / (wd * 6)) ** 2) * gate
pits = np.clip(noise(0.4, lo=30, hi=160) - 2.6, 0, 1)
stone -= 0.25 * pits
# Saw: long nearly straight lines, some deeper, in passes of uneven height
bend = 5.0 * np.sin(2 * np.pi * (x + 0.3)) + 2.0 * np.sin(4 * np.pi * x + 1)
line = rng.standard_normal(N); line2 = np.convolve(np.tile(line, 3), np.ones(3) / 3, 'same')[N:2 * N]
deep = (rng.random(N) > 0.965) * rng.uniform(0.6, 1.6, N)
prof = line2 * 0.35 - np.convolve(np.tile(deep, 3), [0.4, 1, 0.4], 'same')[N:2 * N]
row = (np.arange(N)[:, None] + bend).astype(int) % N
saw = prof[row] * (0.55 + 0.45 * np.clip(noise(1.6, sx=0.3, sy=2, lo=1) * 0.8 + 0.4, 0, 1))
steps = np.cumsum(rng.uniform(60, 190, 9)); lev = rng.uniform(-1, 1, 10)
saw += 0.45 * lev[np.searchsorted(steps / steps[-1] * N, row % N).clip(0, 9)]
saw += 0.18 * fine
saw = 0.5 + 0.16 * saw
damp = np.clip(0.5 + 0.16 * noise(1.5, sx=2.2, sy=0.35, lo=1) + 0.05 * fine, 0, 1)
img = np.stack([stone, saw, damp], -1)
Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).save(sys.argv[1], quality=86, method=6)
import os; print(os.path.getsize(sys.argv[1]) // 1024, 'KB')
