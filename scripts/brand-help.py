"""Create a branded overlay for an already bundled, trusted MkDocs help tree.

Run on a release workstation with Python 3.10+ and lxml. Serve the output before
the original /help/ files. Include the image selector's assets/app.js with
its HTML to brand its runtime translations. Other assets pass through unchanged.
For a container mounting the entire /help/ tree, pass --standalone with a full
offline MkDocs build and an empty output directory. This includes the local
styles, scripts, search workers, fonts and images needed by the help pages.
Never write the transformed pages back into the server's original help tree.
"""
from __future__ import annotations

import argparse
import json
import re
import shutil
from pathlib import Path
from urllib.parse import urlsplit

from lxml import html

SITE = "https://www.fanttec.com/"
ART = "/static/tokenflash/"
# Preserve code, commands, fragment IDs, search locations and data attributes.
SKIP = frozenset({"code", "pre", "script", "style", "kbd", "samp", "textarea", "svg"})
PROSE = re.compile(r"TokenFlash\.ai|数澈软件|TokenFlash|AIStack|(?<![\w./_-])tokenflash(?![\w./_-])")
WEBSITE = re.compile(
    r"https?://(?:(?:[\w-]+\.)*tokenflash\.(?:ai|com)|"
    r"(?:www\.)?(?:github\.com|modelscope\.cn|huggingface\.co)/tokenflash|"
    r"(?:hub\.docker\.com|pypi\.org|quay\.io)/(?:u|r|project|repository)/tokenflash|"
    r"discord\.gg/VXYJzuaqwD)(?=[/?#\s<>()\x22']|$)[^\s<>()\x22']*",
    re.I,
)
CSS = """
:root{--md-accent-fg-color:#2354ed;--md-typeset-a-color:#2354ed}
[data-md-color-scheme=slate]{--md-typeset-a-color:#8dbbff;--md-accent-fg-color:#99ceff}
.md-header__button.md-logo img,.md-nav__button.md-logo img{width:1.55rem;height:1.55rem;object-fit:contain}
.md-header__title{margin-inline-start:.35rem}
.tf-signature{display:block;width:min(17rem,84%);margin:.4rem auto 1.2rem;border:none!important;text-decoration:none!important}
.tf-signature img{display:block;width:100%}
.md-header{box-shadow:0 1px 0 #3569aa18}
.md-nav__link:hover{color:var(--md-accent-fg-color)}
.md-typeset .grid.cards>ul>li{border-radius:.65rem;padding:1rem;border-color:#5484c633}
.md-typeset .grid.cards>ul>li:hover{border-color:#437bfd66;box-shadow:0 5px 18px #255fa014}
.md-typeset .admonition,.md-typeset details,.md-typeset pre>code,.md-search__form{border-radius:.42rem}
.md-typeset .admonition-title{border-radius:.42rem .42rem 0 0}
.md-header .md-search__form{background-color:#91aadc24}
.tf-signature .tf-dark,[data-md-color-scheme=slate] .tf-signature .tf-light{display:none}
[data-md-color-scheme=slate] .tf-signature .tf-dark{display:block}
.md-footer-meta .tf-company{color:inherit;text-decoration:underline;text-underline-offset:.18em}
"""


def prose(value):
    if not value:
        return value
    value = value.replace("试验场", "体验中心").replace("用量与计费", "计量计费")
    value = value.replace("算力资源", "资源纳管")
    value = value.replace("AI 网关", "智能网关").replace("AI网关", "智能网关")
    value = re.sub(r"(?:mailto:)?[\w.+-]+@tokenflash\.ai\b", "范特科技", value, flags=re.I)
    value = WEBSITE.sub(SITE, value)
    return PROSE.sub(
        lambda m: "范特科技" if m.group() in {"TokenFlash.ai", "数澈软件"} else "TokenFlash",
        value,
    )


def website(href):
    if not href:
        return False
    try:
        url = urlsplit(href)
    except ValueError:
        return False
    if url.scheme == "mailto":
        return url.path.lower().endswith("@tokenflash.ai")
    if not url.netloc or url.scheme not in ("", "http", "https"):
        return False
    origin = (url.hostname or "").lower()
    return (
        bool(re.search(r"(^|\.)tokenflash\.(ai|com)$", origin))
        or origin == "discord.gg" and url.path == "/VXYJzuaqwD"
        or origin in {
            "github.com", "www.github.com", "hub.docker.com", "pypi.org",
            "quay.io", "modelscope.cn", "huggingface.co", "raw.githubusercontent.com",
        } and "tokenflash" in url.path.lower().split("/")
    )


def selector_script(source: bytes) -> bytes:
    """Brand only the image selector's dictionaries, never its command builder."""
    def dictionary(match):
        text = re.sub(
            r"(?<![a-zA-Z0-9_./@-])(?:TokenFlash|AIStack)(?![a-zA-Z0-9_./-])",
            "TokenFlash",
            match.group(),
        )
        # The header uses "subtitle", while "title" is the browser tab.
        return re.sub(
            r"""(?m)^([ \t]*["']title["']:\s*)(["'])([^"'\r\n]+)\2""",
            lambda m: m[1] + m[2] + m[3].removesuffix(" - TokenFlash") + " - TokenFlash" + m[2],
            text,
        )

    # English and Chinese ship in CONFIG, additional languages can be separate.
    content = source.decode("utf-8")
    return re.sub(
        r"(?ms)^(?:[ \t]+i18n:\s*\{|CONFIG\.i18n\.[\w-]+\s*=\s*\{).*?^};",
        dictionary,
        content,
    ).encode("utf-8")


def page(source: bytes):
    tree = html.document_fromstring(source.decode("utf-8"))
    head = tree.find("head")
    if head is None:
        raise ValueError("No HTML head in bundled documentation")
    for icon in head.xpath('.//link[@rel="icon"]'):
        icon.set("href", ART + "mark.svg")
    for node in tree.xpath('//div[@class="md-social"]'):
        node.drop_tree()
    for node in tree.xpath('//div[@class="md-copyright__highlight"]'):
        node.clear()
        node.set("class", "md-copyright__highlight")
        node.text = "TokenFlash · "
        node.append(html.fragment_fromstring(
            f'<a class="tf-company" href="{SITE}" target="_blank" rel="noopener noreferrer">范特科技</a>'
        ))
    for script in tree.xpath('//script[@src="assets/app.js"]'):
        if tree.xpath('//img[contains(@class, "logo-wide")]'):
            script.set("src", "assets/app.js?brand=tokenflash")
    for img in tree.iter("img"):
        path = img.get("src", "").lower()
        classes = img.get("class", "").split()
        if path.endswith("/logo-white.png") and "logo-wide" in classes:
            img.set("src", ART + "wordmark-dark.svg")
            img.set("alt", "TokenFlash")
        elif path.endswith(("/logo.png", "/logo-white.png")) and "gps-logo" in classes:
            img.set("src", ART + ("mark-dark.svg" if "white" in path else "mark.svg"))
            img.set("alt", "TokenFlash")
        elif path.endswith("tokenflash-logo.png"):
            wrapper = img.getparent()
            box = wrapper if wrapper.tag == "a" else img
            signature = html.fragment_fromstring(
                f'<a href="{SITE}" class="tf-signature" target="_blank" rel="noopener noreferrer">'
                f'<img class="tf-light" src="{ART}signature.svg" alt="TokenFlash · Fast Inference. Tokens at Scale.">'
                f'<img class="tf-dark" src="{ART}signature-dark.svg" alt="TokenFlash · Fast Inference. Tokens at Scale."></a>'
            )
            box.getparent().replace(box, signature)
        elif "shields.io" in path and "tokenflash" in path:
            parent = img.getparent()
            (parent if parent.tag == "a" else img).drop_tree()
    for p in tree.xpath('//article/p[@align="center"]'):
        if not len(p) and not p.text_content().strip():
            p.drop_tree()
    for el in tree.iter():
        if not isinstance(el.tag, str):
            continue
        if el.tag == "a" and website(el.get("href")):
            el.set("href", SITE)
            el.set("rel", "noopener noreferrer")
            if not len(el) and re.search(r"discord|github|hub\.docker|pypi|tokenflash\.ai", el.text or "", re.I):
                el.text = "范特科技"
        for key in ("alt", "title", "aria-label", "placeholder"):
            if el.get(key):
                el.set(key, prose(el.get(key)))
        if el.tag == "meta" and el.get("name") in {"author", "description"}:
            el.set("content", prose(el.get("content", "")))
        if el.tag not in SKIP and el.text and not any(a.tag in SKIP for a in el.iterancestors()):
            el.text = prose(el.text)
        if el.tail and not any(a.tag in SKIP for a in el.iterancestors()):
            el.tail = prose(el.tail)
    style = html.Element("style")
    style.text = CSS
    head.append(style)
    return html.tostring(tree, encoding="utf-8", method="html", doctype="<!doctype html>")


def search(source: bytes):
    data = json.loads(source)
    for doc in data["docs"]:
        for key in ("title", "text"):
            if isinstance(doc.get(key), str):
                doc[key] = prose(doc[key])
    return json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode("utf-8")


ASSET_EXTENSIONS = {
    ".css", ".gif", ".ico", ".jpeg", ".jpg", ".js", ".otf", ".png",
    ".svg", ".ttf", ".txt", ".webp", ".woff", ".woff2",
}


def standalone_assets(root: Path, out: Path, indexes: list[Path]):
    """Check a complete offline build before populating the mount directory."""
    if out.exists() and (not out.is_dir() or any(out.iterdir())):
        raise ValueError("Use an empty output directory for a standalone bundle")
    if root / "search/search_index.json" not in indexes:
        raise ValueError("The root search index is missing")
    if not (root / "sitemap.xml").is_file():
        raise ValueError("The offline sitemap is missing")
    for path in root.rglob("*"):
        if path.is_symlink():
            raise ValueError(f"Unexpected symbolic link in help input: {path}")
    files = []
    for index in indexes:
        locale = index.parent.parent
        for pattern in (
            "assets/stylesheets/main*.css",
            "assets/javascripts/bundle*.js",
            "assets/javascripts/workers/search*.js",
        ):
            if not any(f.is_file() for f in locale.glob(pattern)):
                raise ValueError(f"Incomplete help assets under {locale}: {pattern}")
        for folder in ("assets", "stylesheets", "javascripts", "image-selector/assets"):
            for f in (locale / folder).rglob("*"):
                if not f.is_file() or f == locale / "image-selector/assets/app.js":
                    continue
                if f.suffix.lower() in ASSET_EXTENSIONS or f.name == "LICENSE":
                    files.append(f)
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument(
        "--standalone", action="store_true",
        help="Include offline resources when serving the whole help directory",
    )
    args = parser.parse_args()
    root, out = args.source.resolve(), args.output.resolve()
    if root == out or root in out.parents or out in root.parents:
        parser.error("Use separate input and output directories")
    if not (root / "index.html").is_file():
        parser.error("Expected a bundled MkDocs help directory")
    indexes = sorted(root.rglob("search_index.json"))
    assets = []
    if args.standalone:
        try:
            assets = standalone_assets(root, out, indexes)
        except ValueError as exc:
            parser.error(str(exc))
    out.mkdir(parents=True, exist_ok=True)
    if (root / "sitemap.xml").is_file():
        (out / "sitemap.xml").write_bytes((root / "sitemap.xml").read_bytes())
    pages = sorted(root.rglob("*.html"))
    for f in assets:
        dst = out / f.relative_to(root)
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(f, dst)
    selectors = sorted(root.rglob("image-selector/assets/app.js"))
    for f in selectors:
        dst = out / f.relative_to(root)
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_bytes(selector_script(f.read_bytes()))
    for i, f in enumerate(pages + indexes, 1):
        dst = out / f.relative_to(root)
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_bytes((page if f.suffix == ".html" else search)(f.read_bytes()))
        # Material requests a sitemap per chapter and language without a proxy.
        if args.standalone and f.name == "index.html" and dst.parent != out:
            shutil.copyfile(out / "sitemap.xml", dst.parent / "sitemap.xml")
        if i % 100 == 0:
            print(i, flush=True)
    print(f"TokenFlash · {len(pages)} pages · {len(indexes)} indexes · {len(selectors)} selectors")


if __name__ == "__main__":
    main()
