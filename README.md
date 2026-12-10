# BoardHack website

Static product site for BoardHack — a local-engine Android assistant for
chess, draughts and corners played on a physical board. The internet is only
used for optional update checks.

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

## Before publishing

1. Replace `YOUR_GITHUB_NAME` in `assets/js/release.js`,
   `assets/data/release-fallback.json` and `template.html` with the GitHub
   owner. Set the published base URL and regenerate SEO files:

   ```bash
   BOARDHACK_SITE_BASE=https://OWNER.github.io/boardhack-site python3 tools/build_locales.py
   ```

2. Push this repository to GitHub as a public repository named
   `boardhack-site`.
3. In repository settings, enable GitHub Pages from the `main` branch at the
   repository root.
4. Create a stable GitHub Release and attach the Android APK under the exact
   asset name `app.apk`. The download buttons use
   `releases/latest/download/app.apk`, so they do not need editing for normal
   releases.
5. Visit statistics (GoatCounter): register at goatcounter.com, then set
   `SUBDOMAIN` in `assets/js/analytics.js` to your account name. The dashboard
   at `https://YOURNAME.goatcounter.com` is owner-only; never commit passwords.
   Actual APK downloads are counted by GitHub per release asset
   (`download_count` in the Releases API).
6. Google Search Console: create a URL-prefix property for the published site,
   replace the `GOOGLE_VERIFICATION_META` comment in `template.html` with the
   `<meta name="google-site-verification" ...>` tag from Search Console,
   re-run `tools/build_locales.py`, deploy, click Verify, then submit
   `sitemap.xml` and request indexing for `/en/` and `/ru/`.

## Updating a release

On the Android side, bump `versionCode`, build the signed release APK
(`./gradlew :app:exportReleaseApk` in the app repository), then upload the
resulting `app.apk` to a new stable GitHub Release. Prereleases are ignored by
the `latest` download URL.

The page reads the newest stable release through the GitHub API, caches it for
six hours in `localStorage`, and falls back to
`assets/data/release-fallback.json` if the API is unavailable.

## Structure

- `template.html` — source one-page template (edit this, not generated files)
- `en/index.html`, `ru/index.html` — generated locale pages (canonical/hreflang)
- `index.html` — generated root redirect to the browser-language locale
- `tools/build_locales.py` — generates locale pages, `sitemap.xml`, `robots.txt`
- `assets/css/` — self-hosted font CSS and the design system
- `assets/js/i18n.js` — RU/EN dictionaries and language switching
- `assets/js/release.js` — GitHub release lookup, links and fallback
- `assets/js/analytics.js` — GoatCounter loader (set SUBDOMAIN after signup)
- `assets/js/main.js` — mobile navigation, reveal animations, lightbox, QR dialog
- `assets/js/vendor/qrcode.min.js` — QR generation (MIT, see vendor licence)
- `assets/img/` — logo, artwork, RU/EN screenshots and social image
- `play/` — reserved space for future browser games
