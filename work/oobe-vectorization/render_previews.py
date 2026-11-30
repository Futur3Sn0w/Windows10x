"""Render static, gradient-aware inspection previews of the OOBE SVGs."""
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
SOURCES = ROOT / "C/Windows/OOBE/Media"
PREVIEWS = HERE / "previews"

def main():
    PREVIEWS.mkdir(exist_ok=True)
    for n in range(2, 8):
        subprocess.run(["magick", str(SOURCES / f"{n}.png"), "-resize", "592x592", str(PREVIEWS / f"source-0{n}.png")], check=True)
    with tempfile.TemporaryDirectory(prefix="oobe-static-svg-") as td:
        td = Path(td)
        for svg in sorted((HERE / "drafts").glob("*.svg")):
            static = td / svg.name
            source = re.sub(r"<style>.*?</style>", "", svg.read_text(), flags=re.S)
            static.write_text(source, encoding="utf-8")
            subprocess.run(["qlmanage", "-t", "-s", "592", "-o", str(td), str(static)], check=True, capture_output=True)
            thumb = td / f"{svg.name}.png"
            width, height = map(float, re.search(r'viewBox="0 0 ([0-9.]+) ([0-9.]+)"', source).groups())
            if width >= height:
                crop = (592, round(592 * height / width))
            else:
                crop = (round(592 * width / height), 592)
            out = PREVIEWS / f"{svg.stem}.png"
            subprocess.run(["magick", str(thumb), "-gravity", "center", "-crop", f"{crop[0]}x{crop[1]}+0+0", "+repage", str(out)], check=True)
    art = [PREVIEWS / f"{name}.png" for name in ("02-desk", "03-student", "04-security", "05-account", "06-keyboard", "07-voices")]
    subprocess.run(["magick", "montage", *map(str, art), "-background", "white", "-geometry", "296x268+8+8", "-tile", "3x2", str(PREVIEWS / "contact-sheet.png")], check=True)
    pairs = []
    for n, name in zip(range(2, 8), ("02-desk", "03-student", "04-security", "05-account", "06-keyboard", "07-voices")):
        pairs.extend([str(PREVIEWS / f"source-0{n}.png"), str(PREVIEWS / f"{name}.png")])
    subprocess.run(["magick", "montage", *pairs, "-background", "white", "-geometry", "480x+12+20", "-tile", "2x6", str(PREVIEWS / "source-comparison-sheet.png")], check=True)
    print(f"Rendered six gradient-aware previews and source comparison sheets in {PREVIEWS}")

if __name__ == "__main__":
    main()
