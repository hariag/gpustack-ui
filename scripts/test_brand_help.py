"""Run with python -B scripts/test_brand_help.py (requires lxml)."""
from pathlib import Path
import runpy
import tempfile
import unittest
import sys
from unittest.mock import patch

from lxml import html

BRAND = runpy.run_path(str(Path(__file__).with_name("brand-help.py")))

PAGE = b"""<!doctype html><html><head><title>Selector</title></head>
<body><img class="logo-wide" src="assets/logo-white.png" alt="TokenFlash">
<img src="assets/logo-white.png" class="another-brand">
<script src="assets/app.js"></script></body></html>"""

class HelpBrandTest(unittest.TestCase):
    def test_retired_tool_dropped_from_all_help_layers(self):
        with tempfile.TemporaryDirectory() as name:
            src = Path(name) / "original"
            dst = Path(name) / "branded"
            for lang in ("", "zh", "ja", "ko"):
                root = src / lang
                (root / "image-selector/assets").mkdir(parents=True)
                (root / "image-selector/index.html").write_bytes(PAGE)
                (root / "image-selector/assets/app.js").write_text("select()")
                (root / "index.html").write_bytes(
                    PAGE.replace(b'<script src="assets/app.js">', b'<a href="image-selector/index.html">Retired</a><a href="faq/">FAQ</a><script src="image-selector/assets/app.js">')
                )
                (root / "search").mkdir()
                (root / "search/search_index.json").write_text(
                    '{"docs":[{"location":"image-selector/"},{"location":"faq/"}]}'
                )
            (src / "sitemap.xml").write_bytes(
                b'<urlset><url><loc>/zh/image-selector/</loc></url><url><loc>/zh/faq/</loc></url></urlset>'
            )
            with patch.object(sys, "argv", ["brand-help.py", str(src), str(dst)]):
                BRAND["main"]()
            self.assertNotIn(b"image-selector",(dst / "sitemap.xml").read_bytes())
            self.assertIn(b"faq", (dst / "sitemap.xml").read_bytes())
            for lang in ("", "zh", "ja", "ko"):
                self.assertEqual((src / lang / "image-selector/index.html").read_bytes(),PAGE)
                self.assertFalse((dst / lang / "image-selector").exists())
                index = (dst / lang / "search/search_index.json").read_bytes()
                self.assertNotIn(b"image-selector",index)
                self.assertIn(b"faq",index)
                root = html.fromstring((dst / lang / "index.html").read_bytes())
                self.assertEqual(root.xpath("//a/@href"), ["faq/"])
                self.assertEqual(root.xpath("//img/@src"), [
                    "/static/tokenflash/wordmark-dark.svg", "assets/logo-white.png"
                ])
                self.assertEqual(root.xpath("//script/@src"), [])


if __name__ == "__main__":
    unittest.main()
