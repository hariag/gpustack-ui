"""Run with python -B scripts/__tests__/test_standalone_help.py (requires lxml)."""

import json
from pathlib import Path
import runpy
import sys
import tempfile
import unittest
from contextlib import redirect_stderr
from io import StringIO
from unittest.mock import patch

BRAND = runpy.run_path(str(Path(__file__).resolve().parents[1] / "brand-help.py"))


class StandaloneHelpTest(unittest.TestCase):
    def setUp(self):
        self.work = tempfile.TemporaryDirectory()
        self.addCleanup(self.work.cleanup)
        self.root = Path(self.work.name) / "original"
        self.output = Path(self.work.name) / "standalone"
        self.page = b'<html><head><title>TokenFlash</title></head><body>TokenFlash</body></html>'
        self.fixture("sitemap.xml", b"<urlset/>")
        for lang in ("", "zh/"):
            self.fixture(lang + "index.html", self.page)
            self.fixture(lang + "user-guide/assistant/index.html", self.page)
            self.fixture(lang + "assets/stylesheets/main.min.css", b"body{}")
            self.fixture(lang + "assets/javascripts/bundle.min.js", b"start()")
            self.fixture(lang + "assets/javascripts/workers/search.min.js", b"search()")
            self.fixture(lang + "javascripts/search-input.js", b"input()")
            self.fixture(lang + "stylesheets/extra.css", b".md-header{}")
            self.fixture(lang + "image-selector/assets/extra.js", b"select()")
            self.fixture(lang + "image-selector/assets/app.js", b"const a = 1;")
            self.fixture(lang + "assets/fonts/demo.woff2", b"font")
            self.fixture(lang + "assets/katex/LICENSE", b"license")
            self.fixture(lang + "search/search_index.json", b'{"docs":[{"title":"TokenFlash"}]}')
            self.fixture(lang + "search/search_index.json.gz", b"outdated")
            self.fixture(lang + "assets/javascripts/unrelated.js.map", b"source")
            self.fixture(lang + "assets/ignore.py", b"source")
            self.fixture(lang + "local.json", b"extra")

    def fixture(self, name, data):
        file = self.root / name
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_bytes(data)

    def render(self, *args):
        argv = ["brand-help.py", *args, str(self.root), str(self.output)]
        with patch.object(sys, "argv", argv):
            BRAND["main"]()

    def test_bundle_preserves_assets_and_replaces_pages_and_search(self):
        self.render("--standalone")
        for lang in ("", "zh/"):
            for name in (
                "assets/stylesheets/main.min.css",
                "assets/javascripts/bundle.min.js",
                "assets/javascripts/workers/search.min.js",
                "assets/fonts/demo.woff2",
                "assets/katex/LICENSE",
                "javascripts/search-input.js",
                "stylesheets/extra.css",
                "image-selector/assets/extra.js",
            ):
                self.assertEqual((self.output / lang / name).read_bytes(),
                                 (self.root / lang / name).read_bytes())
            target = self.output / lang / "user-guide/assistant"
            self.assertIn(b"TokenFlash", (target / "index.html").read_bytes())
            self.assertEqual((target / "sitemap.xml").read_bytes(), b"<urlset/>")
            index = self.output / lang / "search/search_index.json"
            self.assertEqual(json.loads(index.read_text())["docs"][0]["title"], "TokenFlash")
            self.assertEqual((self.root / lang / "index.html").read_bytes(), self.page)
        self.assertFalse(list(self.output.rglob("*.gz")))
        self.assertFalse(list(self.output.rglob("*.map")))
        self.assertFalse(list(self.output.rglob("*.py")))
        self.assertFalse(list(self.output.rglob("local.json")))

    def test_overlay_stays_small(self):
        self.render()
        self.assertFalse((self.output / "zh/assets").exists())
        self.assertFalse((self.output / "zh/user-guide/assistant/sitemap.xml").exists())
        self.assertTrue((self.output / "zh/image-selector/assets/app.js").is_file())

    def test_reject_missing_locale_assets_before_writing(self):
        (self.root / "zh/assets/javascripts/workers/search.min.js").unlink()
        with redirect_stderr(StringIO()), self.assertRaises(SystemExit) as err:
            self.render("--standalone")
        self.assertEqual(err.exception.code, 2)
        self.assertFalse(self.output.exists())

    def test_reject_nonempty_destination(self):
        self.output.mkdir()
        (self.output / "keep.txt").write_text("keep")
        with redirect_stderr(StringIO()), self.assertRaises(SystemExit):
            self.render("--standalone")
        self.assertEqual(list(self.output.iterdir()), [self.output / "keep.txt"])


if __name__ == "__main__":
    unittest.main()
