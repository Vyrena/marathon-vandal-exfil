"""Rebuild Exfil from the editable layout and the published 3.3 art resources."""
import argparse
import hashlib
import os
from pathlib import Path
import shutil
import subprocess
from tempfile import TemporaryDirectory
from zipfile import ZipFile

SOURCE = Path(__file__).resolve().parent
REFERENCE = "b90a932f7a4d7d704cba422995cbb6485e6eeef7e87f71504837c7e6d554635f"


def build(apk, platform, tools):
    if hashlib.sha256(apk.read_bytes()).hexdigest() != REFERENCE:
        raise SystemExit("Expected the official project release of Vandal-Exfil.apk v3.3")

    suffix = ".exe" if os.name == "nt" else ""
    aapt = tools / ("aapt2" + suffix)
    align = tools / ("zipalign" + suffix)
    output = SOURCE.parent / "build" / "Exfil-unsigned.apk"
    output.parent.mkdir(exist_ok=True)
    artwork = ["afterdark.png", "bezel.png", "preview.png", "still.png", "reel.webp"]
    for family in ("block", "sleep"):
        artwork.extend(f"{family}_{key}.png" for key in [*range(10), "sep"])

    with TemporaryDirectory() as temp:
        root = Path(temp)
        res = root / "res"
        shutil.copytree(SOURCE / "res", res)
        dest = res / "drawable-nodpi"
        dest.mkdir(exist_ok=True)
        with ZipFile(apk) as reference:
            for name in artwork:
                (dest / name).write_bytes(reference.read("res/drawable-nodpi-v4/" + name))
        compiled = root / "compiled.zip"
        linked = root / "linked.apk"
        subprocess.run([aapt, "compile", "--dir", res, "-o", compiled], check=True)
        subprocess.run([aapt, "link", "--manifest", SOURCE / "AndroidManifest.xml",
                        "-I", platform, "-0", "webp", "-o", linked, compiled], check=True)
        subprocess.run([align, "-f", "4", linked, output], check=True)
        subprocess.run([align, "-c", "4", output], check=True)
    print(output)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("apk", type=Path, help="Published Exfil 3.3 APK")
    parser.add_argument("platform", type=Path, help="Android SDK platform android.jar")
    parser.add_argument("tools", type=Path, help="Android SDK Build-Tools directory")
    args = parser.parse_args()
    build(args.apk, args.platform, args.tools)
