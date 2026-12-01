from pathlib import Path
import re

import streamlit as st
import streamlit.components.v1 as components

ROOT = Path(__file__).resolve().parent

st.set_page_config(
    page_title="SAE1-lunarnavigator | Lunar Landing Site Navigator",
    page_icon="🌙",
    layout="wide",
    initial_sidebar_state="collapsed",
)

html_path = ROOT / "templates" / "index.html"
css_path = ROOT / "static" / "css" / "style.css"
js_path = ROOT / "static" / "js" / "app.js"

# Fail with a clear message if the repository upload omitted an asset.
for required_file in (html_path, css_path, js_path):
    if not required_file.is_file():
        st.error(f"Không tìm thấy tệp cần thiết: {required_file.relative_to(ROOT)}")
        st.stop()

html = html_path.read_text(encoding="utf-8")
css = css_path.read_text(encoding="utf-8")
js = js_path.read_text(encoding="utf-8")

# Replace Flask/Jinja static references with embedded assets. Streamlit's
# HTML component runs in an iframe, so relative Flask URLs are not available.
html = re.sub(
    r'<link\b[^>]*href="\{\{\s*url_for\(\s*[\'\"]static[\'\"]\s*,\s*filename\s*=\s*[\'\"]css/style\.css[\'\"]\s*\)\s*\}\}"[^>]*>',
    lambda _: "<style>\n" + css + "\n</style>",
    html,
    flags=re.IGNORECASE,
)
html = re.sub(
    r'<script\b[^>]*src="\{\{\s*url_for\(\s*[\'\"]static[\'\"]\s*,\s*filename\s*=\s*[\'\"]js/app\.js[\'\"]\s*\)\s*\}\}"[^>]*>\s*</script>',
    "",
    html,
    flags=re.IGNORECASE,
)
html = html.replace("</body>", "<script>\n" + js + "\n</script>\n</body>")

# A generous component height keeps the full page usable; scrolling remains
# enabled for smaller screens.
components.html(html, height=1900, scrolling=True)
