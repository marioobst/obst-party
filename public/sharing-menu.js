'use strict';
(() => {
  const root = document.getElementById('share');
  if (!root) return;
  const toggle = document.getElementById('share-toggle');
  const panel = document.getElementById('share-panel');
  const input = document.getElementById('share-url');
  const status = document.getElementById('share-status');
  // Use the page's public URL, without preview hosts, tracking queries or fragments.
  const url = document.querySelector('link[rel="canonical"]')?.href || location.origin + location.pathname;
  const title = document.querySelector('meta[property="og:title"]')?.content || document.title;
  const text = `${title} ${url}`;
  const encode = encodeURIComponent;
  const links = {
    bluesky: `https://bsky.app/intent/compose?text=${encode(text)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encode(url)}`,
    telegram: `https://t.me/share/url?url=${encode(url)}&text=${encode(title)}`,
    whatsapp: `https://wa.me/?text=${encode(text)}`,
    x: `https://x.com/intent/post?url=${encode(url)}&text=${encode(title)}`
  };
  for (const link of root.querySelectorAll('[data-share]')) link.href = links[link.dataset.share];
  document.getElementById('share-email').href = `mailto:?subject=${encode(title)}&body=${encode(title + '\n\n' + url)}`;
  input.value = url;

  function close(restoreFocus = false) {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toggle.focus({preventScroll: true});
  }
  toggle.addEventListener('click', () => {
    if (!panel.hidden) return close();
    document.dispatchEvent(new Event('obst:share-open'));
    status.textContent = '';
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    // Pausing the game moves focus to its resume button; return it to sharing.
    toggle.focus({preventScroll: true});
  });
  document.addEventListener('click', event => {
    if (!root.contains(event.target)) close();
  });
  root.addEventListener('focusout', event => {
    if (!root.contains(event.relatedTarget)) close();
  });
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) {
      event.preventDefault();
      event.stopPropagation();
      close(true);
    }
  });
  input.addEventListener('click', () => input.select());
  document.getElementById('share-copy').addEventListener('click', async () => {
    status.textContent = '';
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(url);
      status.textContent = 'Link kopiert!';
    } catch {
      input.focus();
      input.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch { /* Keep manual selection. */ }
      status.textContent = copied ? 'Link kopiert!' : 'Bitte den markierten Link kopieren.';
    }
  });
  document.getElementById('share-device').addEventListener('click', async () => {
    status.textContent = '';
    if (typeof navigator.share !== 'function') {
      status.textContent = 'Dein Browser bietet kein Geräte-Teilen-Menü. Nutze „Link kopieren“ oder einen der Links.';
      return;
    }
    try {
      await navigator.share({title, url});
    } catch (error) {
      if (error.name !== 'AbortError') status.textContent = 'Das Teilen-Menü konnte nicht geöffnet werden. Nutze „Link kopieren“ oder einen der Links.';
    }
  });
  window.addEventListener('pagehide', () => close());
})();
