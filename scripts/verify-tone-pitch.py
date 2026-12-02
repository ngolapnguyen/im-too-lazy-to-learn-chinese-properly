#!/usr/bin/env python3
"""Spot-check tone clips ma1-ma4 by manifest id prefix (requires librosa)."""
from __future__ import annotations

import json
import sys
from pathlib import Path

try:
    import numpy as np
    import librosa
except ImportError:
    print("SKIP: librosa not installed — no pitch verification")
    sys.exit(0)

AUDIO = Path("public/audio")
manifest = json.loads((AUDIO / "manifest.json").read_text(encoding="utf-8"))
files: dict[str, str] = manifest.get("files", {})

PREFIXES = ["ma1__妈", "ma2__麻", "ma3__马", "ma4__骂", "ma5__吗"]


def find_file(prefix: str) -> Path | None:
    for fid, url in files.items():
        if not fid.startswith(prefix):
            continue
        rel = url.lstrip("/")
        if rel.startswith("audio/"):
            rel = rel[len("audio/") :]
        return AUDIO / rel
    return None


def pitch_stats(path: Path) -> tuple[float, float]:
    y, sr = librosa.load(path, sr=16000, mono=True)
    f0, _, _ = librosa.pyin(y, fmin=80, fmax=400, sr=sr)
    f0 = f0[~np.isnan(f0)]
    if len(f0) < 5:
        return 0.0, 0.0
    mid = len(f0) // 2
    first = float(np.nanmean(f0[:mid]))
    last = float(np.nanmean(f0[mid:]))
    return first, last - first


def main() -> None:
    flags: list[str] = []
    for prefix in PREFIXES:
        p = find_file(prefix)
        if not p:
            flags.append(f"MISSING {prefix}")
            continue
        f0_start, delta = pitch_stats(p)
        print(f"{prefix}: {p.name} f0≈{f0_start:.0f}Hz Δend={delta:+.0f}Hz")
        if prefix.startswith("ma2") and delta < 5:
            flags.append(f"{prefix}: weak rising Δ={delta:.0f}")
        if prefix.startswith("ma4") and delta > -5:
            flags.append(f"{prefix}: weak falling Δ={delta:.0f}")

    if flags:
        print("FLAGS (heuristic; listen manually if unsure):")
        for f in flags:
            print(" ", f)
    else:
        print("Tone spot-check OK (heuristic)")


if __name__ == "__main__":
    main()