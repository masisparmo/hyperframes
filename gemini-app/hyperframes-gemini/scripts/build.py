"""Gabungkan scenes.js (const VIDEO = {...};) ke template. Tanpa internet.
python3 scripts/build.py scenes.js video.html"""
import pathlib, re, sys
from urllib.parse import quote_plus

src, out = sys.argv[1:3]
html = (pathlib.Path(__file__).resolve().parent.parent / "assets" / "template.html").read_text(encoding="utf-8")
js = pathlib.Path(src).read_text(encoding="utf-8").strip()
if not js.startswith("const VIDEO"):
    sys.exit("scenes.js harus dimulai dengan: const VIDEO = {")
bad = re.findall(r"Math\.random|Date\.now|new Date|setTimeout|setInterval|requestAnimationFrame|fetch\(", js)
if bad:
    sys.exit("Tidak boleh dipakai di adegan: " + ", ".join(sorted(set(bad))))
start, end = html.index("const VIDEO"), html.index("/* ================= MESIN")
html = html[:start] + js + "\n" + html[end:]
font = re.search(r'\bfont:\s*["\']([^"\']+)', js)
if font:
    html = html.replace("family=Patrick+Hand", "family=" + quote_plus(font.group(1)))
title = re.search(r'\btitle:\s*["\']([^"\']+)', js)
if title:
    html = html.replace("<title>Video</title>", f"<title>{title.group(1)}</title>")
pathlib.Path(out).write_text(html, encoding="utf-8")
print(f"{out}: {len(html)} karakter, {len(re.findall(r'\bvo:', js))} adegan")
