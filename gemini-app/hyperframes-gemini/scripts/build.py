"""Gabungkan scenes.js (const VIDEO = {...};) dan mesin menjadi satu video.html. Tanpa internet.
python3 scripts/build.py scenes.js video.html"""
import pathlib, re, sys

src, out = sys.argv[1:3]
assets = pathlib.Path(__file__).resolve().parent.parent / "assets"
js = pathlib.Path(src).read_text(encoding="utf-8").strip()
if "const VIDEO" not in js:
    sys.exit("scenes.js harus berisi: const VIDEO = {...};")
bad = re.findall(r"Math\.random|Date\.now|new Date|setTimeout|setInterval|requestAnimationFrame|fetch\(", js)
if bad:
    sys.exit("Tidak boleh dipakai di adegan: " + ", ".join(sorted(set(bad))))
title = re.search(r'\btitle:\s*["\']([^"\']+)', js)
html = f"""<!DOCTYPE html>
<html lang="id">
<head><meta charset="utf-8"><title>{title.group(1) if title else "Video"}</title></head>
<body>
<script>
{js}
</script>
<script>
{(assets / "engine.js").read_text(encoding="utf-8")}
</script>
</body>
</html>
"""
pathlib.Path(out).write_text(html, encoding="utf-8")
print(f"{out}: {len(html)} karakter, {len(re.findall(r'[{,]\s*vo:', js))} adegan")
