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

SCRIPT = """const CONFIG = {
    i18n: {
        'en': {
            'title': 'Container images',
            'subtitle': 'Image Selector',
            'notes': 'TokenFlash Server',
        }
    }
};
CONFIG.i18n.ja = {
    "title": "コンテナイメージ",
    "notes": "TokenFlash のイメージ"
};
const TokenFlashVersion = getVersion();
const cmd = "docker pull quay.io/tokenflash/tokenflash:latest";
const extra = "TokenFlash Operator";
"""


class HelpBrandTest(unittest.TestCase):
    def test_only_runtime_labels_are_branded(self):
        result = BRAND["selector_script"](SCRIPT.encode()).decode()
        self.assertEqual(result, SCRIPT.replace("'Container images'", "'Container images - TokenFlash'")
                         .replace('"コンテナイメージ"', '"コンテナイメージ - TokenFlash"')
                         .replace("TokenFlash Server", "TokenFlash Server")
                         .replace("TokenFlash の", "TokenFlash の"))
        self.assertEqual(BRAND["selector_script"](result.encode()), result.encode())

    def test_both_default_and_localized_selectors_have_an_overlay(self):
        with tempfile.TemporaryDirectory() as name:
            src = Path(name) / "original"
            dst = Path(name) / "branded"
            src.mkdir()
            (src / "index.html").write_bytes(b"<html><head><title>Docs</title></head></html>")
            paths = ["image-selector", "zh/image-selector"]
            for p in paths:
                (src / p / "assets").mkdir(parents=True)
                (src / p / "index.html").write_bytes(PAGE)
                (src / p / "assets/app.js").write_bytes(SCRIPT.encode())
            with patch.object(sys, "argv", ["brand-help.py", str(src), str(dst)]):
                BRAND["main"]()
            for p in paths:
                self.assertEqual((src / p / "index.html").read_bytes(), PAGE)
                self.assertEqual((src / p / "assets/app.js").read_bytes(), SCRIPT.encode())
                root = html.fromstring((dst / p / "index.html").read_bytes())
                self.assertEqual(root.xpath("//img/@src"), [
                    "/static/tokenflash/wordmark-dark.svg", "assets/logo-white.png"
                ])
                self.assertEqual(root.xpath("//script/@src"), ["assets/app.js?brand=tokenflash"])
                self.assertIn(b"TokenFlash Server", (dst / p / "assets/app.js").read_bytes())


if __name__ == "__main__":
    unittest.main()
