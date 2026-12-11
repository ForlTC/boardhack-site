(function () {
  'use strict';

  // GitHub owner/repo hosting this site and its releases. Downloads use the
  // site repository; the APK asset is always named app.apk.
  var GITHUB_OWNER = 'ForlTC';
  var SITE_REPO = 'boardhack-site';
  var APP_REPO = 'boardhack';
  var REPO = GITHUB_OWNER + '/' + SITE_REPO;
  var APP_REPO_FULL = GITHUB_OWNER + '/' + APP_REPO;
  var LATEST_APK_URL = 'https://github.com/' + REPO + '/releases/latest/download/app.apk';
  var API_URL = 'https://api.github.com/repos/' + REPO + '/releases/latest';
  var FALLBACK_URL = (/(^|\/)(en|ru)(\/|$)/.test(window.location.pathname) ? '../' : '') + 'assets/data/release-fallback.json';
  var CACHE_KEY = 'boardhack-release-cache-v1';
  var CACHE_TTL_MS = 6 * 60 * 60 * 1000;
  var lastRelease = null;

  function currentLang() {
    return window.BoardHackI18n ? window.BoardHackI18n.getLang() : document.documentElement.lang || 'en';
  }

  function setLinks() {
    document.querySelectorAll('.js-download-apk').forEach(function (el) {
      el.setAttribute('href', LATEST_APK_URL);
    });
    document.querySelectorAll('.js-repo-link').forEach(function (el) {
      el.setAttribute('href', 'https://github.com/' + REPO);
    });
    document.querySelectorAll('.js-releases-link').forEach(function (el) {
      el.setAttribute('href', 'https://github.com/' + REPO + '/releases');
    });
    document.querySelectorAll('.js-source-link').forEach(function (el) {
      el.setAttribute('href', 'https://github.com/' + REPO);
    });
    document.querySelectorAll('.js-app-source-link').forEach(function (el) {
      el.setAttribute('href', 'https://github.com/' + APP_REPO_FULL);
    });
  }

  function findApk(release) {
    if (!release || !Array.isArray(release.assets)) return null;
    return release.assets.find(function (asset) { return asset && asset.name === 'app.apk'; }) || null;
  }

  function formatSize(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return null;
    var mib = bytes / (1024 * 1024);
    var value = mib.toFixed(1);
    if (currentLang() === 'ru') return value.replace('.', ',') + ' МиБ';
    return value + ' MiB';
  }

  function formatDate(iso) {
    if (!iso) return null;
    var date = new Date(iso);
    if (Number.isNaN(date.getTime())) return null;
    try {
      return new Intl.DateTimeFormat(currentLang() === 'ru' ? 'ru-RU' : 'en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }).format(date);
    } catch (e) {
      return iso.slice(0, 10);
    }
  }

  function render(release) {
    if (!release) return;
    lastRelease = release;
    var apk = findApk(release);
    var version = release.tag_name || release.name;
    var date = formatDate(release.published_at);
    var size = apk ? formatSize(apk.size) : null;
    var sha = apk && apk.digest ? String(apk.digest).replace(/^sha256:/i, '') : null;

    if (version) {
      document.querySelectorAll('[data-release-version]').forEach(function (el) { el.textContent = version; });
    }
    if (date) {
      document.querySelectorAll('[data-release-date]').forEach(function (el) { el.textContent = date; });
    }
    if (size) {
      document.querySelectorAll('[data-release-size]').forEach(function (el) { el.textContent = size; });
    }
    if (sha) {
      document.querySelectorAll('[data-release-sha]').forEach(function (el) { el.textContent = sha; });
    }
  }

  function readCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.data || !Number.isFinite(parsed.fetchedAt)) return null;
      if (Date.now() - parsed.fetchedAt > CACHE_TTL_MS) return null;
      return parsed.data;
    } catch (e) {
      return null;
    }
  }

  function writeCache(data) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ fetchedAt: Date.now(), data: data }));
    } catch (e) {}
  }

  async function fetchJson(url, timeoutMs) {
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, timeoutMs || 6000);
    try {
      var response = await fetch(url, {
        signal: controller.signal,
        headers: { 'Accept': 'application/vnd.github+json' }
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function loadFallback() {
    try {
      return await fetchJson(FALLBACK_URL, 4000);
    } catch (e) {
      return null;
    }
  }

  async function refresh() {
    setLinks();
    var cached = readCache();
    if (cached) {
      render(cached);
    } else {
      var localFallback = await loadFallback();
      if (localFallback) render(localFallback);
    }

    try {
      var release = await fetchJson(API_URL, 6000);
      if (release && release.tag_name) {
        writeCache(release);
        render(release);
        return release;
      }
      throw new Error('Unexpected GitHub release payload');
    } catch (e) {
      if (!cached) {
        var fallback = await loadFallback();
        if (fallback) render(fallback);
      }
      return lastRelease;
    }
  }

  window.BoardHackRelease = {
    repo: REPO,
    latestApkUrl: LATEST_APK_URL,
    refresh: refresh,
    render: render
  };

  document.addEventListener('DOMContentLoaded', function () {
    setLinks();
    refresh();
  });
  window.addEventListener('boardhack:languagechange', function () {
    if (lastRelease) render(lastRelease);
  });
})();
