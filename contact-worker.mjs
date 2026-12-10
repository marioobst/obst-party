const recipient = 'party@marioobst.com';
const sender = 'party@formular.marioobst.com';
// URL-encoded German/non-ASCII text can require nine bytes per character.
const maxBytes = 65536;
const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export function contactRoute(pathname) {
  const match = pathname.match(/^(\/(?:obstgartenwache|obst-fusion|obst-rallye|obst-n-plopp|obstland))?\/api\/kontakt$/);
  return match ? {prefix: match[1] || ''} : null;
}

function reply(request, route, status, message) {
  const headers = {'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY'};
  if (status === 405) headers.Allow = 'POST';
  if (status === 429) headers['Retry-After'] = '60';
  if (request.headers.get('Accept')?.includes('application/json')) {
    headers['Content-Type'] = 'application/json; charset=utf-8';
    return new Response(JSON.stringify({ok: status === 200, message}), {status, headers});
  }
  headers['Content-Type'] = 'text/html; charset=utf-8';
  headers['Content-Security-Policy'] = "default-src 'none'; style-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'";
  return new Response(`<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Kontakt – OBST.PARTY</title><link rel="stylesheet" href="/contact.css"></head><body><main class="contact-result"><h1>${status === 200 ? 'Danke für Deine Nachricht.' : 'Nachricht noch nicht gesendet.'}</h1><p>${escape(message)}</p><p><a href="${route.prefix}/impressum#kontakt">Zurück zum Kontaktformular</a></p><p><a href="mailto:${recipient}">${recipient}</a></p></main></body></html>`, {status, headers});
}

async function readBody(request) {
  const reader = request.body?.getReader();
  if (!reader) return '';
  const chunks = [];
  let length = 0;
  while (true) {
    const {value, done} = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > maxBytes) {await reader.cancel(); throw new RangeError('Body too large');}
    chunks.push(value);
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {bytes.set(chunk, offset); offset += chunk.byteLength;}
  return new TextDecoder('utf-8', {fatal: true}).decode(bytes);
}

export async function handleContact(request, env) {
  const url = new URL(request.url), route = contactRoute(url.pathname);
  if (!route) return new Response('Not found', {status: 404});
  const respond = (status, message) => reply(request, route, status, message);
  if (request.method !== 'POST') return respond(405, 'Bitte verwende das Kontaktformular im Impressum.');
  if (request.headers.get('Origin') !== url.origin || request.headers.get('Sec-Fetch-Site') === 'cross-site') return respond(403, 'Bitte öffne das Kontaktformular direkt auf dieser Website.');
  if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/x-www-form-urlencoded') return respond(415, 'Dieses Nachrichtenformat wird nicht unterstützt.');
  if (Number(request.headers.get('Content-Length')) > maxBytes) return respond(413, 'Die Nachricht ist zu lang. Bitte verwende höchstens 5.000 Zeichen.');
  if (!env.CONTACT_EMAIL?.send || !env.CONTACT_LIMIT?.limit) return respond(503, 'Das Kontaktformular ist gerade nicht verfügbar. Bitte schreibe an party@marioobst.com.');
  try {
    const ip = request.headers.get('CF-Connecting-IP');
    if (!ip) return respond(503, 'Das Kontaktformular ist gerade nicht verfügbar. Bitte schreibe an party@marioobst.com.');
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip)));
    const key = 'obst-party-contact:' + Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
    const {success} = await env.CONTACT_LIMIT.limit({key});
    if (!success) return respond(429, 'Bitte warte eine Minute, bevor Du eine weitere Nachricht sendest.');
  } catch {return respond(503, 'Das Kontaktformular ist gerade nicht verfügbar. Bitte schreibe an party@marioobst.com.');}
  let fields;
  try {fields = new URLSearchParams(await readBody(request));}
  catch (error) {return respond(error instanceof RangeError ? 413 : 400, 'Die Nachricht konnte nicht gelesen werden. Bitte prüfe Deine Eingaben.');}
  const allowed = new Set(['name', 'email', 'message', 'website']);
  for (const key of fields.keys()) if (!allowed.has(key) || fields.getAll(key).length !== 1) return respond(400, 'Bitte verwende die vorgesehenen Formularfelder.');
  const name = (fields.get('name') || '').trim(), email = (fields.get('email') || '').trim(), message = (fields.get('message') || '').trim();
  if (fields.get('website') || name.length > 100 || /[\x00-\x1f\x7f]/.test(name) || email.length > 254 || !/^[^\s<>@\x00-\x1f\x7f-\uffff]+@[a-z\d](?:[a-z\d.-]*[a-z\d])?\.[a-z]{2,63}$/i.test(email) || message.length < 3 || message.length > 5000 || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(message)) return respond(400, 'Bitte prüfe Deine E-Mail-Adresse und Nachricht (3 bis 5.000 Zeichen). Der Name ist freiwillig.');
  try {
    await env.CONTACT_EMAIL.send({
      from: {email: sender, name: 'OBST.PARTY Kontakt'}, to: recipient,
      replyTo: email, subject: 'Neue Nachricht über OBST.PARTY',
      text: `Kontaktformular: https://obst.party${route.prefix}/impressum\nName: ${name || '(nicht angegeben)'}\nAntwortadresse: ${email}\n\n${message}`
    });
  } catch {return respond(502, 'Die Nachricht konnte nicht übermittelt werden. Bitte versuche es später erneut oder schreibe an party@marioobst.com.');}
  return respond(200, 'Deine Nachricht wurde zur Zustellung an Mario übergeben. Danke!');
}
