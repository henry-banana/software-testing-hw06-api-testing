"""Render the six required HW06 Markdown deliverables to A4 PDFs via Playwright."""

import html
import re
from pathlib import Path
from markdown_it import MarkdownIt
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
TEMP_DIR = Path("D:/Cache/Temp/hw06-pdf-render")

TARGETS = [
    ROOT / "23120262_Report.md",
    ROOT / "ai-audit/AI-Audit-Report.md",
    ROOT / "ai-audit/AI-Critique.md",
    ROOT / "ai-audit/[AI-03] - FIT@HCMUS - AI Disclosure Form_Vn.md",
    ROOT / "ai-audit/[AI-04] - FIT@HCMUS - AI Reflective Statement_Vn.md",
    ROOT / "ai-audit/[AI-05] - FIT@HCMUS - AI Privacy Checklist_Vn.md",
]

CSS = """
@page { size: A4; margin: 16mm 14mm; }
* { box-sizing: border-box; }
body {
  font-family: "Segoe UI", Arial, sans-serif;
  font-size: 10.5pt;
  line-height: 1.55;
  color: #1e293b;
  margin: 0;
}
h1 { font-size: 18pt; color: #0f172a; margin: 0 0 10px; border-bottom: 2px solid #cbd5e1; padding-bottom: 6px; }
h2 { font-size: 13.5pt; color: #1e3a5f; margin: 18px 0 8px; break-after: avoid; }
h3 { font-size: 11.2pt; color: #334155; margin: 12px 0 6px; break-after: avoid; }
p { margin: 6px 0; }
ul, ol { margin: 6px 0; padding-left: 20px; }
li { margin: 3px 0; }
a { color: #1d4ed8; text-decoration: none; word-break: break-word; }
code {
  font-family: Consolas, "Cascadia Mono", monospace;
  font-size: 9.2pt;
  background: #f1f5f9;
  padding: 1px 4px;
  border-radius: 3px;
}
pre {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 10px 12px;
  overflow-x: auto;
  break-inside: avoid;
}
pre code { background: none; padding: 0; }
blockquote {
  margin: 10px 0;
  padding: 8px 12px;
  border-left: 4px solid #2563eb;
  background: #eff6ff;
  color: #1e3a8a;
  break-inside: avoid;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin: 10px 0;
  font-size: 9.5pt;
}
th, td {
  border: 1px solid #cbd5e1;
  padding: 6px 8px;
  text-align: left;
  vertical-align: top;
}
th { background: #1e3a5f; color: #ffffff; font-weight: 600; }
tr { break-inside: avoid; }
tbody tr:nth-child(even) td { background: #f8fafc; }
img {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 10px auto;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  break-inside: avoid;
}
td img {
  max-height: 72px;
  margin: 2px 0;
  border: none;
}
"""


def md_to_html(md_path: Path) -> str:
    md = MarkdownIt("commonmark", {"html": True, "linkify": False}).enable(["table", "strikethrough"])
    raw = md_path.read_text(encoding="utf-8")
    body = md.render(raw)
    body = re.sub(r"<li>\s*\[x\]\s*", "<li>☑ ", body, flags=re.IGNORECASE)
    body = re.sub(r"<li>\s*\[ \]\s*", "<li>☐ ", body)
    body = re.sub(r"<p>\s*\[x\]\s*", "<p>☑ ", body, flags=re.IGNORECASE)
    body = re.sub(r"<p>\s*\[ \]\s*", "<p>☐ ", body)
    base_href = md_path.parent.resolve().as_uri() + "/"
    title = html.escape(md_path.stem)
    return (
        f"<!doctype html><html lang='vi'><head><meta charset='utf-8'>"
        f"<base href='{base_href}'><title>{title}</title>"
        f"<style>{CSS}</style></head><body>{body}</body></html>"
    )


def main():
    TEMP_DIR.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        for index, md_path in enumerate(TARGETS):
            html_file = TEMP_DIR / f"doc_{index}.html"
            html_file.write_text(md_to_html(md_path), encoding="utf-8")
            page.goto(html_file.as_uri(), wait_until="networkidle")
            loaded = page.evaluate(
                """() => Array.from(document.images).every(img => img.complete && img.naturalWidth > 0)"""
            )
            if not loaded:
                raise RuntimeError(f"Unloaded image detected while rendering {md_path}")
            pdf_path = md_path.with_suffix(".pdf")
            page.pdf(path=str(pdf_path), format="A4", print_background=True)
            header = pdf_path.read_bytes()[:5]
            if header != b"%PDF-":
                raise RuntimeError(f"Invalid PDF output: {pdf_path}")
            print(f"Exported {pdf_path.relative_to(ROOT)} ({pdf_path.stat().st_size:,} bytes)")
        browser.close()


if __name__ == "__main__":
    main()
