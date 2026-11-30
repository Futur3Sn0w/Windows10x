"""Build a non-production 4x upscale/palette-trace comparison for scene 5."""
from pathlib import Path
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parent.parent.parent
HERE = Path(__file__).resolve().parent
SOURCE = ROOT / "C/Windows/OOBE/Media/5.png"
SVG_OUT = HERE / "hero-01-upscale-trace.svg"
PNG_OUT = HERE / "previews/hero-01-upscale-trace.png"
W, H, SCALE = 296, 268, 4

def run(*args, input_text=None):
    return subprocess.run(args, check=True, capture_output=True, text=True, input=input_text).stdout

def main():
    with tempfile.TemporaryDirectory(prefix="oobe-upscale-trace-") as td:
        td = Path(td)
        base = td / "base-palette.png"
        enlarged = td / "enlarged.png"
        quantized = td / "quantized.png"
        run("magick", str(SOURCE), "-median", "3x3", "-colors", "16", "+dither", "-depth", "8", str(base))
        run("magick", str(base), "-filter", "Lanczos", "-resize", f"{W*SCALE}x{H*SCALE}!", str(enlarged))
        run("magick", str(enlarged), "-colors", "16", "+dither", "-depth", "8", str(quantized))
        hist = run("magick", str(quantized), "-format", "%c", "histogram:info:-")
        colors = re.findall(r"\s*(\d+):[^\n]*#([0-9A-Fa-f]{6})", hist)
        colors.sort(key=lambda item: int(item[0]), reverse=True)
        background = colors[0][1].lower()
        paths = []
        for _count, color in colors:
            color = color.lower()
            if color == background:
                continue
            mask, traced = td / f"{color}.pbm", td / f"{color}.svg"
            run("magick", str(quantized), "-fill", "white", "+opaque", f"#{color}", "-fill", "black", "-opaque", f"#{color}", "-threshold", "50%", "-morphology", "Close", "Disk:3", "-morphology", "Open", "Disk:2", str(mask))
            subprocess.run(["potrace", "-s", "--flat", "--turdsize", "24", "--alphamax", "1.0", "--opttolerance", "0.4", "-o", str(traced), str(mask)], check=True, capture_output=True, text=True)
            body = traced.read_text()
            paths.extend(f'<path fill="#{color}" d="{d}"/>' for d in re.findall(r'<path\s+d="([^"]+)"\s*/?>', body))

    SVG_OUT.write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="Non-production 4x upscale-and-trace comparison">
<rect width="{W}" height="{H}" fill="white"/>
<g transform="scale({1/(SCALE*10)})"><g transform="translate(0 {H*SCALE*10}) scale(1 -1)">{''.join(paths)}</g></g>
</svg>\n''', encoding="utf-8")
    run("magick", "-background", "white", "-density", "144", str(SVG_OUT), "-resize", "592x536", str(PNG_OUT))
    print(f"Wrote {SVG_OUT} with {len(paths)} traced color paths; this comparison is not production artwork.")

if __name__ == "__main__":
    main()
