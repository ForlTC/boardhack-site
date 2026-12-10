(function () {
  'use strict';

  function initNav() {
    var burger = document.querySelector('.burger');
    var nav = document.getElementById('mainNav');
    if (!burger || !nav) return;

    function close() {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }

    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', close);
    });

    document.addEventListener('click', function (event) {
      if (!nav.contains(event.target) && !burger.contains(event.target)) close();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') close();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 920) close();
    }, { passive: true });
  }

  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -5% 0px' });
    items.forEach(function (el) { observer.observe(el); });
    // Safety net for anchor jumps, full-page captures and browsers that throttle
    // IntersectionObserver delivery: content must never stay invisible.
    setTimeout(function () {
      items.forEach(function (el) { el.classList.add('is-visible'); });
    }, 6000);
  }

  function initLightbox() {
    var dialog = document.getElementById('lightbox');
    var image = document.getElementById('lightboxImage');
    var caption = document.getElementById('lightboxCaption');
    if (!dialog || !image || !caption || typeof dialog.showModal !== 'function') return;

    document.querySelectorAll('[data-lightbox]').forEach(function (button) {
      button.addEventListener('click', function () {
        var scope = button.closest('figure, article');
        var thumb = button.querySelector('img');
        var text = scope ? scope.querySelector('figcaption') : null;
        var heading = scope ? scope.querySelector('h3') : null;
        var src = button.getAttribute('data-lightbox');
        if (!src && thumb) src = thumb.currentSrc || thumb.src;
        if (src) image.src = src;
        image.alt = thumb ? thumb.alt : '';
        caption.textContent = text
          ? text.textContent.trim()
          : (heading ? heading.textContent.trim() : button.getAttribute('aria-label') || '');
        dialog.showModal();
      });
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
  }

  function canonicalUrl() {
    try {
      var url = new URL(window.location.href);
      url.search = '';
      url.hash = '';
      url.pathname = url.pathname.replace(/index\.html$/, '');
      if (url.pathname === '') url.pathname = '/';
      return url.href;
    } catch (e) {
      return window.location.href;
    }
  }

  function initQr() {
    var openBtn = document.getElementById('qrOpenBtn');
    var dialog = document.getElementById('qrDialog');
    var box = document.getElementById('qrCode');
    var urlEl = document.getElementById('qrUrl');
    var copyBtn = document.getElementById('qrCopyBtn');
    if (!openBtn || !dialog || !box || typeof dialog.showModal !== 'function') return;

    openBtn.addEventListener('click', function () {
      var url = canonicalUrl();
      urlEl.textContent = url;
      box.innerHTML = '';
      if (window.QRCode) {
        try {
          new window.QRCode(box, {
            text: url,
            width: 224,
            height: 224,
            colorDark: '#141210',
            colorLight: '#ffffff',
            correctLevel: window.QRCode.CorrectLevel.M,
          });
        } catch (e) { /* URL text below still works */ }
      }
      dialog.showModal();
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });

    if (copyBtn && navigator.clipboard) {
      copyBtn.addEventListener('click', function () {
        navigator.clipboard.writeText(canonicalUrl()).catch(function () {});
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initReveal();
    initLightbox();
    initQr();
  });
})();
