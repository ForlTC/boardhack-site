# BoardHack website

Static product site for BoardHack — a local-engine Android assistant for
chess, draughts and corners played on a physical board. The internet is only
used for optional update checks.

- Live site: <https://ForlTC.github.io/boardhack-site/>
- Download APK: <https://github.com/ForlTC/boardhack-site/releases/latest/download/app.apk>
- Releases: <https://github.com/ForlTC/boardhack-site/releases>

The site is plain HTML, CSS and JavaScript with no framework, database or
server code. Locale pages are generated from `template.html` by
`tools/build_locales.py` (no other build step).

## Local preview

From this directory:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/> (redirects to `/en/` or `/ru/` by browser
language) or directly <http://localhost:8000/en/> / <http://localhost:8000/ru/>.

After editing `template.html` or the dictionaries in `assets/js/i18n.js`,
regenerate the locale pages:

```bash
python3 tools/build_locales.py
```

The published base URL is configured in `tools/build_locales.py` (currently
`https://ForlTC.github.io/boardhack-site`). For a custom domain, re-run the
generator with `BOARDHACK_SITE_BASE=https://your-domain` and update the
absolute links in `404.html` to match.

## Deployment notes

- GitHub Pages: deploy from the `main` branch at the repository root. The
  generated `en/` and `ru/` pages are committed; the root `index.html`
  redirects to the browser-language locale.
- Releases: create a stable GitHub Release and attach the Android APK under
  the exact asset name `app.apk`. The download buttons use
  `releases/latest/download/app.apk`, so they do not need editing for normal
  releases.
- Release metadata: the page first renders `assets/data/release-fallback.json`,
  then refreshes it from the GitHub Releases API and caches the result for six
  hours in `localStorage`. Keep the fallback in sync with the current APK.
- Visit statistics: the GoatCounter counter is configured in
  `assets/js/analytics.js` (`SUBDOMAIN = 'boardhack'`); its dashboard is
  visible only to the site owner. Actual APK downloads are counted by GitHub
  per release asset (`download_count` in the Releases API).
- Google Search Console: after creating a URL-prefix property, replace the
  `GOOGLE_VERIFICATION_META` comment in `template.html` with the
  `<meta name="google-site-verification" ...>` tag from Search Console,
  re-run the generator, deploy, click Verify, then submit `sitemap.xml` and
  request indexing for `/en/` and `/ru/`.
- `.nojekyll` is an empty marker file that disables Jekyll processing on
  GitHub Pages, so every file is served exactly as stored in the repository.
  `404.html` is the custom not-found page served by GitHub Pages for unknown
  URLs; it is marked `noindex` so search engines ignore it.

## Updating a release

On the Android side, bump `versionCode`, build the signed release APK
(`./gradlew :app:exportReleaseApk` in the app repository), then upload the
resulting `app.apk` to a new stable GitHub Release. Prereleases are ignored by
the `latest` download URL. Update `assets/data/release-fallback.json` (and the
visible SHA-256 initial text in `template.html` when it changes), then re-run
`tools/build_locales.py`.

## Structure

- `template.html` — source one-page template (edit this, not generated files)
- `en/index.html`, `ru/index.html` — generated locale pages (canonical/hreflang)
- `index.html` — generated root redirect to the browser-language locale
- `404.html` — custom GitHub Pages not-found page (noindex)
- `.nojekyll` — disables Jekyll processing on GitHub Pages
- `sitemap.xml`, `robots.txt` — generated SEO files
- `tools/build_locales.py` — generates locale pages, `sitemap.xml`, `robots.txt`
- `assets/css/` — self-hosted font CSS and the design system
- `assets/js/i18n.js` — RU/EN dictionaries and language switching
- `assets/js/release.js` — GitHub release lookup, links and fallback
- `assets/js/analytics.js` — configured GoatCounter loader (`boardhack`)
- `assets/js/main.js` — mobile navigation, reveal animations, lightbox, QR dialog
- `assets/js/vendor/qrcode.min.js` — QR generation (MIT, see vendor licence)
- `assets/img/` — logo, artwork, RU/EN screenshots and social image
- `play/` — reserved space for future browser games
