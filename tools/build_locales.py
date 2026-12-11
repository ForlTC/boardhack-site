#!/usr/bin/env python3
"""Generate /en/ and /ru/ locale pages, root redirect, sitemap and robots.txt
from template.html. Run after editing template.html or assets/js/i18n.js:

    python3 tools/build_locales.py

Set BOARDHACK_SITE_BASE to the published base URL (no trailing slash), e.g.
https://OWNER.github.io/boardhack-site  (default placeholder until the
GitHub owner is known). Re-run after changing it.
"""

import html
import os
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = os.environ.get(
    "BOARDHACK_SITE_BASE",
    "https://ForlTC.github.io/boardhack-site",
).rstrip("/")

# Public Google Forms feedback link. Change this one value (and re-run the
# generator) to replace the form later.
FEEDBACK_URL = (
    "https://docs.google.com/forms/d/e/"
    "1FAIpQLScgweD31nzXHTrC3SJ9sS9Q09AHWr2ZNZyrc7E-96FQqP8NMA/viewform"
)

LOCALES = {
    "en": {
        "title": "BoardHack — Chess, Checkers & Board Game Assistant",
        "description": (
            "BoardHack is an Android assistant for chess, checkers (draughts) and Corners, "
            "with local computer engines, voice move input and spoken engine replies."
        ),
        "og_locale": "en_US",
        "alt_locale": "ru_RU",
    },
    "ru": {
        "title": "BoardHack — помощник для шахмат, шашек и настольных игр",
        "description": (
            "BoardHack — Android-помощник для шахмат, шашек и уголков с локальными "
            "компьютерными движками, голосовым вводом ходов и озвучкой ответов движка."
        ),
        "og_locale": "ru_RU",
        "alt_locale": "en_US",
    },
}


def esc(value: str) -> str:
    return html.escape(value, quote=True)


def build_locale(template: str, lang: str, meta: dict) -> str:
    canonical = f"{BASE}/{lang}/"
    replacements = {
        "__META_TITLE__": esc(meta["title"]),
        "__META_DESCRIPTION__": esc(meta["description"]),
        "__OG_TITLE__": esc(meta["title"]),
        "__OG_DESCRIPTION__": esc(meta["description"]),
        "__TWITTER_TITLE__": esc(meta["title"]),
        "__TWITTER_DESCRIPTION__": esc(meta["description"]),
        "__CANONICAL_URL__": canonical,
        "__EN_URL__": f"{BASE}/en/",
        "__RU_URL__": f"{BASE}/ru/",
        "__OG_LOCALE__": meta["og_locale"],
        "__OG_ALT_LOCALE__": meta["alt_locale"],
        "__OG_IMAGE__": f"{BASE}/assets/img/og-image.jpg",
        "__FEEDBACK_URL__": esc(FEEDBACK_URL),
    }
    page = template
    for key, value in replacements.items():
        page = page.replace(key, value)

    page = page.replace('<html lang="en">', f'<html lang="{lang}">', 1)
    # Locale pages live one level deeper than assets.
    page = re.sub(r'((?:src|href|data-screenshot-(?:ru|en))=")assets/', r"\1../assets/", page)
    page = page.replace('href="THIRD_PARTY_NOTICES.md"', 'href="../THIRD_PARTY_NOTICES.md"')
    return page


ROOT_REDIRECT = """<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>BoardHack — Chess, Checkers &amp; Board Game Assistant</title>
  <meta name="description" content="BoardHack is an Android assistant for chess, checkers (draughts) and Corners, with local computer engines, voice move input and spoken engine replies.">
  <link rel="canonical" href="__EN_URL__">
  <link rel="alternate" hreflang="en" href="__EN_URL__">
  <link rel="alternate" hreflang="ru" href="__RU_URL__">
  <link rel="alternate" hreflang="x-default" href="__EN_URL__">
  <meta http-equiv="refresh" content="0; url=__EN_URL__">
  <script>
    (function () {
      try {
        var languages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
        var lang = languages.some(function (l) { return (l || '').toLowerCase().indexOf('ru') === 0; }) ? 'ru' : 'en';
        var target = lang + '/' + window.location.hash;
        window.location.replace(target);
      } catch (e) {
        window.location.replace('en/');
      }
    })();
  </script>
</head>
<body>
  <p>BoardHack: <a href="__EN_URL__">English</a> · <a href="__RU_URL__">Русский</a></p>
</body>
</html>
"""


def main() -> None:
    template = (ROOT / "template.html").read_text(encoding="utf-8")

    for lang, meta in LOCALES.items():
        out_dir = ROOT / lang
        out_dir.mkdir(exist_ok=True)
        (out_dir / "index.html").write_text(build_locale(template, lang, meta), encoding="utf-8")
        print(f"built {lang}/index.html")

    root_page = (
        ROOT_REDIRECT.replace("__EN_URL__", f"{BASE}/en/")
        .replace("__RU_URL__", f"{BASE}/ru/")
        .replace("__BASE__", BASE)
    )
    (ROOT / "index.html").write_text(root_page, encoding="utf-8")
    print("built index.html (root redirect)")

    sitemap = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
        'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
        f'  <url><loc>{BASE}/en/</loc>'
        f'<xhtml:link rel="alternate" hreflang="en" href="{BASE}/en/"/>'
        f'<xhtml:link rel="alternate" hreflang="ru" href="{BASE}/ru/"/></url>\n'
        f'  <url><loc>{BASE}/ru/</loc>'
        f'<xhtml:link rel="alternate" hreflang="en" href="{BASE}/en/"/>'
        f'<xhtml:link rel="alternate" hreflang="ru" href="{BASE}/ru/"/></url>\n'
        "</urlset>\n"
    )
    (ROOT / "sitemap.xml").write_text(sitemap, encoding="utf-8")
    print("built sitemap.xml")

    robots = (
        "User-agent: *\n"
        "Allow: /\n"
        "Disallow: /play/\n"
        f"Sitemap: {BASE}/sitemap.xml\n"
    )
    (ROOT / "robots.txt").write_text(robots, encoding="utf-8")
    print("built robots.txt")

    # 404.html is served at arbitrary unknown URLs, so its links must be
    # absolute. Normalize them to the current BASE on every generation.
    not_found_path = ROOT / "404.html"
    if not_found_path.exists():
        not_found = not_found_path.read_text(encoding="utf-8")
        updated = re.sub(
            r'href="https://[^"]*?(/assets/[^"]*|/#download|/)"',
            lambda match: f'href="{BASE}{match.group(1)}"',
            not_found,
        )
        if updated != not_found:
            not_found_path.write_text(updated, encoding="utf-8")
        print("built 404.html")


if __name__ == "__main__":
    main()
