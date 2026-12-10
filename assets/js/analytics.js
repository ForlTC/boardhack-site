(function () {
  'use strict';

  // GoatCounter (privacy-friendly, cookieless unique-visit counting).
  // After registering at goatcounter.com, set SUBDOMAIN to your account name,
  // e.g. 'boardhack'. Empty = analytics disabled. Never put a password here:
  // this value is public in the page source and only identifies the site.
  var SUBDOMAIN = 'boardhack';

  if (!SUBDOMAIN) return;

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  script.setAttribute('data-goatcounter', 'https://' + SUBDOMAIN + '.goatcounter.com/count');
  document.body.appendChild(script);
})();
