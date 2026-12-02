/* Cloudflare Web Analytics: public site only. The token is a public beacon identifier, not an API credential. */
(() => {
  'use strict';
  const { hostname, pathname, protocol } = window.location;
  if (protocol !== 'https:' || hostname !== 'iccompsci.github.io' ||
      pathname === '/internal' || pathname.startsWith('/internal/')) return;
  if (document.querySelector('script[data-cf-beacon]')) return;
  const beacon = document.createElement('script');
  beacon.defer = true;
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.setAttribute('data-cf-beacon', JSON.stringify({ token: 'dbe20187e769452eaf51ae65927ff100' }));
  document.head.appendChild(beacon);
})();
