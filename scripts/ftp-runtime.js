'use strict';
// Runs before the existing sharing scripts, on any host and at any folder depth.
(() => {
  const root = new URL('./', document.currentScript.src);
  const page = document.documentElement.dataset.ftpPage;
  const configuredBase = document.documentElement.dataset.ftpBase;
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = new URL(page, root).href;
  for (const meta of document.querySelectorAll('meta[data-ftp-url]')) {
    meta.content = new URL(meta.dataset.ftpUrl, root).href;
  }
  function relocate(value) {
    if (typeof value === 'string') {
      if (value.startsWith('./') || value.startsWith('../')) return new URL(value, canonical.href).href;
      if (configuredBase && value.startsWith(configuredBase)) return new URL(value.slice(configuredBase.length), root).href;
      return value;
    }
    if (Array.isArray(value)) return value.map(relocate);
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, relocate(item)]));
    return value;
  }
  for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
    script.textContent = JSON.stringify(relocate(JSON.parse(script.textContent)));
  }
})();
