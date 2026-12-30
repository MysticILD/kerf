# Lays the eight groups side by side in one grey picture, so that packing it cannot mix them.
import sys, json, os
import numpy as np
from PIL import Image
d, h, out = sys.argv[1], int(sys.argv[2]), sys.argv[3]
a = np.fromfile(f'{d}/light.bin', np.float32).reshape(h, 1024, 8)
top = [float(np.percentile(a[..., g][a[..., g] > 0], 99.96)) for g in range(8)]
s = np.stack([np.sqrt(np.clip(a[..., g] / top[g], 0, 1)) for g in range(8)], -1)
full = np.zeros((1024, 1024, 8), np.float32); full[:h] = s[:1024]
sheet = np.concatenate([np.concatenate([full[..., g] for g in r], 1) for r in ((0, 1, 2, 3), (4, 5, 6, 7))], 0)
os.makedirs(out, exist_ok=True)
Image.fromarray((sheet * 255 + 0.5).astype(np.uint8)).save(f'{out}/light.webp', quality=88, method=6)
json.dump([round(t, 4) for t in top], open(f'{out}/light.json', 'w'))
print('peaks', [round(t, 2) for t in top], os.path.getsize(f'{out}/light.webp') // 1024, 'KB')
