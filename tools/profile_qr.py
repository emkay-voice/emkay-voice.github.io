"""QR codes for emkay.ai/profiles/ (profiles/qr/<id>.svg).

One per ready-made profile in emkay-voice/emkay's web/setups/index.json, for
app.emkay.ai/?setup=<id> – no language: the device it is scanned on uses its own.
Run it again when a profile is added:

    pip install segno
    python3 tools/profile_qr.py [path or URL of index.json]
"""
import json
import pathlib
import sys
import urllib.request

import segno

SRC = sys.argv[1] if len(sys.argv) > 1 else "https://app.emkay.ai/setups/index.json"
OUT = pathlib.Path(__file__).resolve().parents[1] / "profiles" / "qr"

if SRC.startswith("http"):
    with urllib.request.urlopen(SRC) as r:
        index = json.load(r)
else:
    index = json.loads(pathlib.Path(SRC).read_text(encoding="utf-8"))
OUT.mkdir(parents=True, exist_ok=True)
for p in index["setups"]:
    qr = segno.make(f"https://app.emkay.ai/?setup={p['id']}", error="m")
    qr.save(str(OUT / f"{p['id']}.svg"), scale=4, border=2, xmldecl=False, svgns=True)
    print(p["id"])
