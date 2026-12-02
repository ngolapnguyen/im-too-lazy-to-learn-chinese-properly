#!/usr/bin/env python3
"""Batch-generate MP3 clips via Edge-TTS + ffmpeg mono re-encode."""
from __future__ import annotations

import argparse
import asyncio
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import edge_tts

VOICES = {
    "female": "zh-CN-XiaoxiaoNeural",
    "male": "zh-CN-YunxiNeural",
}


async def synthesize_one(
    entry: dict,
    out_path: Path,
    skip_existing: bool,
) -> tuple[str, str | None]:
    if skip_existing and out_path.is_file() and out_path.stat().st_size > 500:
        return entry["id"], None

    voice = VOICES.get(entry.get("voice", "female"), VOICES["female"])
    rate = entry.get("rate", "-15%")
    text = entry["speakText"]

    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tmp:
        tmp_path = tmp.name

    try:
        communicate = edge_tts.Communicate(text, voice=voice, rate=rate)
        await communicate.save(tmp_path)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        # mono 22.05kHz ~48kbps
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-i",
                tmp_path,
                "-ac",
                "1",
                "-ar",
                "22050",
                "-b:a",
                "48k",
                str(out_path),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        return entry["id"], None
    except Exception as exc:  # noqa: BLE001
        return entry["id"], str(exc)
    finally:
        Path(tmp_path).unlink(missing_ok=True)


async def run_batch(
    catalog_path: Path,
    audio_dir: Path,
    skip_existing: bool,
    concurrency: int,
    subdir: str = "",
    write_manifest: bool = True,
):
    data = json.loads(catalog_path.read_text(encoding="utf-8"))
    entries: list[dict] = data["entries"]
    sem = asyncio.Semaphore(concurrency)
    errors: list[tuple[str, str]] = []

    async def worker(entry: dict) -> None:
        entry_sub = (entry.get("subdir") or "").strip("/")
        base_sub = subdir.strip("/") or entry_sub
        rel = f"{base_sub}/{entry['id']}.mp3" if base_sub else f"{entry['id']}.mp3"
        out_path = audio_dir / rel
        async with sem:
            eid, err = await synthesize_one(entry, out_path, skip_existing)
            if err:
                errors.append((eid, err))
            else:
                print(f"OK {eid}", flush=True)

    await asyncio.gather(*[worker(e) for e in entries])

    if not write_manifest:
        if errors:
            print(f"ERRORS {len(errors)}", file=sys.stderr)
            for eid, err in errors[:20]:
                print(f"  {eid}: {err}", file=sys.stderr)
            sys.exit(1)
        print(f"Generated {len(entries)} clips under {audio_dir}", flush=True)
        return

    manifest = {
        "version": 1,
        "generatedAt": data.get("generatedAt"),
        "voices": data.get("voices"),
        "files": {
            e["id"]: (
                f"/audio/{e['subdir'].strip('/')}/{e['id']}.mp3"
                if (e.get("subdir") or "").strip("/")
                else f"/audio/{e['id']}.mp3"
            )
            for e in entries
        },
        "bySpeakText": {"female": {}, "male": {}},
        "byHanziRaw": {"female": {}, "male": {}},
    }
    for e in entries:
        v = e.get("voice", "female")
        if v not in manifest["bySpeakText"]:
            v = "female"
        url = manifest["files"][e["id"]]
        manifest["bySpeakText"][v][e["speakText"]] = url
        if e.get("hanzi") and e.get("rawPinyin"):
            manifest["byHanziRaw"][v][f"{e['hanzi']}|{e['rawPinyin']}"] = url
        if e.get("hanzi"):
            manifest["byHanziRaw"][v][e["hanzi"]] = url

    manifest_path = audio_dir / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    src_manifest = Path("src/data/audioManifest.json")
    src_manifest.write_text(
        manifest_path.read_text(encoding="utf-8"), encoding="utf-8"
    )
    print(f"Manifest: {manifest_path} ({len(entries)} files)", flush=True)
    if errors:
        print(f"ERRORS {len(errors)}", file=sys.stderr)
        for eid, err in errors[:20]:
            print(f"  {eid}: {err}", file=sys.stderr)
        sys.exit(1)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--catalog", default="scripts/.audio-catalog.json")
    parser.add_argument("--out", default="public/audio")
    parser.add_argument("--skip-existing", action="store_true")
    parser.add_argument("--concurrency", type=int, default=6)
    parser.add_argument("--subdir", default="", help="Force output under this subfolder (e.g. tts)")
    parser.add_argument("--no-manifest", action="store_true", help="Skip manifest.json generation")
    args = parser.parse_args()
    asyncio.run(
        run_batch(
            Path(args.catalog),
            Path(args.out),
            args.skip_existing,
            args.concurrency,
            args.subdir,
            not args.no_manifest,
        )
    )


if __name__ == "__main__":
    main()