#!/usr/bin/env python3
"""Makes dist/<id>.zip, ready to add in Crescode. The same sources always give the same bytes."""

import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent
plugin_id = json.loads((ROOT / "plugin.json").read_text("utf-8"))["id"]
target = ROOT / "dist" / f"{plugin_id}.zip"
target.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(target, "w") as archive:
    for name in ("plugin.json", "main.js", "ja.json", "en.json"):
        archive.writestr(zipfile.ZipInfo(name), (ROOT / name).read_bytes(), zipfile.ZIP_DEFLATED)
print(target.relative_to(ROOT))
