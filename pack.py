"""Build the browser preview and package its offline HTML for download."""
from base64 import b64encode
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parent
template = (root / "index.template.html").read_text()
stylesheet = (root / "styles.css").read_text()
application = (root / "app.js").read_text()

font_styles = []
font_licenses = []
for name, file, weights in [
    ("Inter", "inter", "400 800"),
    ("Space Grotesk", "space-grotesk", "400 700"),
]:
    font = root / "assets" / f"{file}-latin.woff2"
    license_file = root / "assets" / f"{file}-OFL.txt"
    font_styles.append(
        f'@font-face{{font-family:"{name}";font-style:normal;font-weight:{weights};'
        f'font-display:swap;src:url(data:font/woff2;base64,{b64encode(font.read_bytes()).decode()})'
        ' format("woff2");}'
    )
    font_licenses.append(f"<!-- {name}\n{license_file.read_text()}\n-->")

page = template.replace("/* STYLES */", "\n".join(font_styles + [stylesheet]))
page = page.replace("/* APPLICATION */", application)
page = page.replace("</html>", "\n".join(font_licenses) + "\n</html>")
output = root / "dist" / "index.html"
output.parent.mkdir(exist_ok=True)
output.write_text(page)

download = output.with_name("registro-rapido.zip")
with ZipFile(download, "w", compression=ZIP_DEFLATED) as archive:
    archive.write(output, arcname="registro-rapido.html")

for artifact in (output, download):
    print(f"{artifact.name} · {artifact.stat().st_size:,} bytes")
