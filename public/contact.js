'use strict';
(() => {
  const form = document.querySelector('.contact-form');
  if (!form) return;
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector('.contact-status');
  let sending = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    sending = true;
    button.disabled = true;
    status.dataset.error = 'false';
    status.textContent = 'Deine Nachricht wird übermittelt …';
    try {
      const response = await fetch(form.action, {
        method: 'POST', credentials: 'omit', cache: 'no-store',
        headers: {Accept: 'application/json'},
        body: new URLSearchParams(new FormData(form)),
        signal: AbortSignal.timeout(20000)
      });
      const result = await response.json().catch(() => ({ok:false,message:'Die Zustellung konnte nicht bestätigt werden. Bitte versuche es später erneut oder schreibe an party@marioobst.com.'}));
      if (!response.ok || !result.ok) throw new Error(result.message || 'Die Nachricht konnte nicht übermittelt werden. Bitte versuche es später erneut oder schreibe an party@marioobst.com.');
      form.reset();
      status.textContent = result.message;
    } catch (error) {
      status.dataset.error = 'true';
      status.textContent = error.name === 'TimeoutError' || error.name === 'TypeError'
        ? 'Die Zustellung konnte nicht bestätigt werden. Deine Eingaben bleiben erhalten. Bitte versuche es später erneut oder schreibe an party@marioobst.com.'
        : error.message;
    } finally {
      sending = false;
      button.disabled = false;
      status.focus({preventScroll: true});
    }
  });
})();
