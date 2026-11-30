"""Create an experimental color-traced SVG from the first OOBE hero image."""

from pathlib import Path
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "C/Windows/OOBE/Media/5.png"
OUTPUT = Path(__file__).with_name("hero-01-experiment.svg")
WIDTH, HEIGHT = 296, 268
PARTS = [
    ("person", 74, 48, 150, 197, 0.08),
    ("clapper", 0, 0, 98, 96, 0.42),
    ("calendar", 0, 105, 66, 83, 0.50),
    ("envelope", 173, 24, 82, 82, 0.58),
    ("smile", 190, 84, 54, 62, 0.66),
    ("message", 224, 80, 72, 78, 0.72),
    ("photo", 210, 148, 78, 76, 0.78),
    ("dice", 0, 184, 92, 84, 0.84),
    ("gamepad", 169, 194, 112, 74, 0.90),
]


def run(*args):
    return subprocess.run(args, check=True, capture_output=True, text=True).stdout


def colors(image):
    histogram = run("magick", str(image), "-format", "%c", "histogram:info:-")
    found = re.findall(r"\s*(\d+):[^\n]*#([0-9A-Fa-f]{6})", histogram)
    return [color for _count, color in sorted(found, key=lambda pair: int(pair[0]), reverse=True)]


def trace_part(source, name, x, y, width, height, delay, workdir, palette, background_color):
    crop = workdir / f"{name}.png"
    run("magick", str(source), "-crop", f"{width}x{height}+{x}+{y}", "+repage", str(crop))
    paths = []
    for color in palette:
        if color == background_color:
            continue
        mask = workdir / f"{name}-{color}.pbm"
        svg = workdir / f"{name}-{color}.svg"
        run("magick", str(crop), "-fill", "white", "+opaque", f"#{color}", "-fill", "black", "-opaque", f"#{color}", "-threshold", "50%", str(mask))
        subprocess.run(["potrace", "-s", "--flat", "-o", str(svg), str(mask)], check=True, capture_output=True, text=True)
        body = svg.read_text()
        paths.extend((color, path) for path in re.findall(r'<path\s+d="([^"]+)"\s*/?>', body))
    lines = [f'<g class="part part-{name}" style="--delay:{delay}s" transform="translate({x} {y})">', f'<g transform="translate(0 {height}) scale(.1 -.1)">']
    lines.extend(f'<path fill="#{color}" d="{path}"/>' for color, path in paths)
    lines.append("</g>")
    lines.append("</g>")
    return "\n".join(lines), len(paths)


def main():
    groups = []
    path_count = 0
    with tempfile.TemporaryDirectory(prefix="oobe-svg-") as tmp:
        workdir = Path(tmp)
        quantized = workdir / "quantized.png"
        run("magick", str(SOURCE), "-colors", "18", "+dither", "-depth", "8", str(quantized))
        palette = colors(quantized)
        background_color = palette[0] if palette else None
        for part in PARTS:
            group, count = trace_part(quantized, *part, workdir, palette, background_color)
            groups.append(group)
            path_count += count

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WIDTH} {HEIGHT}" role="img" aria-label="Illustration of a person surrounded by everyday app icons">
  <style>
    .part {{ opacity: 0; transform-box: fill-box; transform-origin: center; animation: arrive .8s cubic-bezier(.2,.75,.25,1) var(--delay) both; }}
    .part-person {{ animation-name: person-arrive; }}
    @keyframes person-arrive {{ from {{ opacity: 0; transform: translateY(7px) scale(.97); }} to {{ opacity: 1; transform: translateY(0) scale(1); }} }}
    @keyframes arrive {{ 0% {{ opacity: 0; transform: scale(.86) rotate(var(--from-angle, -5deg)); }} 70% {{ opacity: 1; transform: scale(1.015) rotate(1deg); }} 100% {{ opacity: 1; transform: scale(1) rotate(0); }} }}
    @media (prefers-reduced-motion: reduce) {{ .part {{ animation: none; opacity: 1; transform: none; }} }}
  </style>
  <rect width="{WIDTH}" height="{HEIGHT}" fill="#f9f8f4"/>
  {chr(10).join(groups)}
</svg>
'''
    OUTPUT.write_text(svg)
    print(f"Wrote {OUTPUT} ({path_count} color paths)")


if __name__ == "__main__":
    main()
