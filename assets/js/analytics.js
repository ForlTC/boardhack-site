(function () {
  'use strict';

  // GoatCounter (privacy-friendly, cookieless unique-visit counting).
  // SUBDOMAIN is public in the page source and only identifies the site;
  // empty means analytics disabled. Never put a password here.
  var SUBDOMAIN = 'boardhack';

  if (!SUBDOMAIN) return;

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  script.setAttribute('data-goatcounter', 'https://' + SUBDOMAIN + '.goatcounter.com/count');
  document.body.appendChild(script);
})();
