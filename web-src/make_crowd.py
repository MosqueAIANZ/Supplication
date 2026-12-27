"""Makes light copies of the head, hand and foot in web/people.json for the men who come only for the prayer.

pip install fast-simplification; python3 make_crowd.py ../web/people.json
"""
import base64
import json
import sys

import fast_simplification
import numpy as np

path = sys.argv[1]
data = json.load(open(path))
raw = lambda text, kind: np.frombuffer(base64.b64decode(text), kind)
b64 = lambda a, kind: base64.b64encode(np.asarray(a, kind).tobytes()).decode()
low = {}
for name, count in (("head", 620), ("beard", 300), ("cap", 170), ("hand", 90), ("foot", 70)):
    piece = data[name]
    v = raw(piece["p"], "<i2").reshape(-1, 3) / 1e4
    t = raw(piece["i"], "<u2").reshape(-1, 3).astype(np.int32)
    # join vertices that share a place, so the surface has no cracks when it is simplified
    _, first, same = np.unique(np.round(v, 5), axis=0, return_index=True, return_inverse=True)
    t = same.reshape(-1)[t]
    t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]
    joined = v[first]
    nv, nt = fast_simplification.simplify(joined.astype(np.float32), t, target_count=min(count, len(t)))
    low[name] = {"p": b64(np.round(nv * 1e4), "<i2"), "i": b64(nt.ravel(), "<u2")}
    if "c" in piece:                                   # each new corner takes the colour of the nearest old one
        colour = raw(piece["c"], "u1").reshape(-1, 3)[first]
        near = np.array([np.argmin(((joined - p) ** 2).sum(1)) for p in nv])
        low[name]["c"] = b64(colour[near], "u1")
    print(name, len(nv), len(nt))
data["low"] = low
json.dump(data, open(path, "w"))
