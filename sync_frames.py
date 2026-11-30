#!/usr/bin/env python3
"""
Đồng bộ đầy đủ danh sách khung cho repo teongweii/Locket-DN:
- Giữ nguyên khung đã có trong frames.json (nếu đã có URL i.ibb.co hoặc URL hợp lệ)
- Bổ sung khung còn thiếu từ frames_seed.json (hoặc danh sách khung mới của bạn)
- Hỗ trợ upload ảnh mới lên ImgBB qua biến môi trường IMGBB_API_KEY (không đặt expiration)
- Lưu tiến độ liên tục vào frames.json và tự động git push lên nhánh hiện tại
"""

from __future__ import annotations

import base64
import json
import os
import subprocess
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent
FRAMES_JSON = ROOT_DIR / "frames.json"
SEED_JSON = ROOT_DIR / "frames_seed.json"
CUSTOM_JSON = ROOT_DIR / "custom_frames.json"

DEFAULT_HEADERS = {
    "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X)",
}


def load_json_dict(path: Path) -> dict:
    if not path.exists():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except Exception as exc:
        print(f"⚠️ Không đọc được {path.name}: {exc}")
        return {}


def save_frames_json(frames: dict) -> None:
    FRAMES_JSON.write_text(
        json.dumps(frames, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )


def download_bytes(url: str) -> bytes:
    req = urllib.request.Request(url, headers=DEFAULT_HEADERS)
    with urllib.request.urlopen(req, timeout=25) as resp:
        return resp.read()


def upload_to_imgbb(api_key: str, raw_bytes: bytes, name: str) -> str:
    payload = urllib.parse.urlencode({
        "key": api_key,
        "name": name,
        "image": base64.b64encode(raw_bytes).decode("ascii"),
    }).encode("utf-8")
    req = urllib.request.Request(
        "https://api.imgbb.com/1/upload",
        data=payload,
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=35) as resp:
        result = json.loads(resp.read().decode("utf-8"))
    if not result.get("success"):
        raise RuntimeError(f"ImgBB upload failed for {name}: {result}")
    return result["data"]["url"]


def is_hosted_url(url: str) -> bool:
    u = (url or "").strip()
    return u.startswith("https://i.ibb.co/") or u.startswith("https://raw.githubusercontent.com/teongweii/")


def sync_all_frames() -> dict:
    api_key = os.environ.get("IMGBB_API_KEY", "").strip()
    existing_frames = load_json_dict(FRAMES_JSON)
    seed_frames = load_json_dict(SEED_JSON)
    custom_frames = load_json_dict(CUSTOM_JSON)

    merged_targets: dict[str, dict] = {}
    for fid, item in seed_frames.items():
        if isinstance(item, dict):
            merged_targets[fid] = dict(item)
    for fid, item in existing_frames.items():
        if isinstance(item, dict):
            merged_targets[fid] = {**merged_targets.get(fid, {}), **item}
    for fid, item in custom_frames.items():
        if isinstance(item, dict):
            merged_targets[fid] = {**merged_targets.get(fid, {}), **item}

    result_frames: dict[str, dict] = dict(existing_frames)
    total = len(merged_targets)
    processed = 0
    uploaded_now = 0

    for idx, (fid, spec) in enumerate(merged_targets.items(), start=1):
        name = spec.get("name") or fid
        category = spec.get("category") or "Frames"
        bg = spec.get("bg") or "#202020"
        src_url = (spec.get("url") or "").strip()
        prev_item = existing_frames.get(fid, {})
        prev_url = (prev_item.get("url") or "").strip() if isinstance(prev_item, dict) else ""

        force_reupload = bool(spec.get("reupload", False))
        if not force_reupload and is_hosted_url(prev_url):
            result_frames[fid] = {
                "name": name,
                "category": category,
                "url": prev_url,
                "bg": bg,
            }
            continue

        if not force_reupload and is_hosted_url(src_url):
            result_frames[fid] = {
                "name": name,
                "category": category,
                "url": src_url,
                "bg": bg,
            }
            processed += 1
            continue

        if not src_url:
            print(f"[{idx}/{total}] ⏭️ Bỏ qua {fid}: chưa có url ảnh nguồn")
            continue

        if not api_key:
            print(f"[{idx}/{total}] ⚠️ Thiếu IMGBB_API_KEY để upload {fid}, giữ url hiện tại nếu có")
            if prev_url:
                result_frames[fid] = {
                    "name": name,
                    "category": category,
                    "url": prev_url,
                    "bg": bg,
                }
            continue

        try:
            raw_bytes = download_bytes(src_url)
            hosted_url = upload_to_imgbb(api_key, raw_bytes, fid)
            result_frames[fid] = {
                "name": name,
                "category": category,
                "url": hosted_url,
                "bg": bg,
            }
            processed += 1
            uploaded_now += 1
            print(f"[{idx}/{total}] ✅ {fid} -> {hosted_url}")
            if uploaded_now % 5 == 0:
                save_frames_json(result_frames)
            time.sleep(0.45)
        except Exception as exc:
            print(f"[{idx}/{total}] ⚠️ Lỗi xử lý {fid}: {exc}")
            if prev_url:
                result_frames[fid] = {
                    "name": name,
                    "category": category,
                    "url": prev_url,
                    "bg": bg,
                }
            time.sleep(1.0)

    save_frames_json(result_frames)
    print(f"\n🎉 Hoàn tất! Tổng khung trong frames.json: {len(result_frames)} | Mới thêm/đồng bộ: {processed} | Upload mới: {uploaded_now}")
    return result_frames


def git_push_frames(total_frames: int) -> None:
    subprocess.run(["git", "add", "frames.json"], cwd=ROOT_DIR, check=False)
    status = subprocess.run(
        ["git", "status", "--porcelain", "frames.json"],
        cwd=ROOT_DIR,
        text=True,
        capture_output=True,
    )
    if not status.stdout.strip():
        print("ℹ️ frames.json không có thay đổi mới so với Git.")
        return

    commit_msg = f"Sync frames.json ({total_frames} frames) - teongweii"
    commit_res = subprocess.run(
        ["git", "commit", "-m", commit_msg],
        cwd=ROOT_DIR,
        text=True,
        capture_output=True,
    )
    if commit_res.returncode != 0:
        print("⚠️ Không commit được:", commit_res.stderr.strip() or commit_res.stdout.strip())
        return

    push_res = subprocess.run(
        ["git", "push"],
        cwd=ROOT_DIR,
        text=True,
        capture_output=True,
    )
    if push_res.returncode == 0:
        print("🚀 Đã push frames.json lên repo teongweii/Locket-DN thành công!")
    else:
        print("⚠️ Chưa push tự động được:", push_res.stderr.strip() or push_res.stdout.strip())


def main() -> None:
    frames = sync_all_frames()
    git_push_frames(len(frames))


if __name__ == "__main__":
    main()
