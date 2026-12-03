#!/usr/bin/env python3
"""Split Somo's voice packs into small shards that load only when a line needs them.

    python3 tools/split-audio.py          # somo2/audio/en.json -> somo2/audio/ogg/00.json..63.json (+ index.json)
                                          # somo2/audio/en-mp3.json -> somo2/audio/mp3/...
The big packs stay where they are (older copies of the app still use them). A clip key goes to shard
djb2(key) % N; src/b2/team.js uses the same hash. Run it again after adding recordings.
"""
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent / 'somo2' / 'audio'
N = 64
def djb2(s):
    h = 5381
    for ch in s:
        h = (h * 33 + ord(ch)) & 0xffffffff
    return h
for src, fmt in (('en.json', 'ogg'), ('en-mp3.json', 'mp3')):
    pack = json.loads((ROOT / src).read_text())
    shards = [dict() for _ in range(N)]
    for k, v in pack.items():
        shards[djb2(k) % N][k] = v
    out = ROOT / fmt; out.mkdir(exist_ok=True)
    for i, sh in enumerate(shards):
        (out / f'{i:02d}.json').write_text(json.dumps(sh, separators=(',', ':')))
    (out / 'index.json').write_text(json.dumps({'n': N, 'keys': len(pack), 'v': 1}))
    sizes = [len(json.dumps(s)) for s in shards]
    print(f'{src}: {len(pack)} clips -> {fmt}/ {N} shards, {min(sizes)//1024}-{max(sizes)//1024} KB each')
