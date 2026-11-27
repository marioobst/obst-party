# OBST.PARTY

Ein kleines statisches Browser-Spiel. Ohne Framework, Cookies, Analytics, Web Storage, IndexedDB oder Service Worker. Beim Laden und Spielen entstehen keine externen Anfragen durch den Websitecode; erst das bewusste Öffnen eines Teilen-Links führt zum gewählten Dienst. Spielstände und Toneinstellung leben ausschließlich im Arbeitsspeicher und werden beim Neuladen oder Verlassen verworfen (auch beim Zurücknavigieren über den Back/Forward-Cache).

## Lokal

`python3 -m http.server 8787 --directory public`

Dann http://localhost:8787 öffnen. Maus, Touch oder Pfeiltasten bewegen den Korb. P oder Escape pausiert. Frisches Obst gibt 10 Punkte; verpasstes Obst und gefangenes faules Obst kosten ein Leben. Nach drei Fehlern endet die Runde. Audio wird erst nach einer Benutzeraktion per Web Audio erzeugt.

## Cloudflare-Veröffentlichung

Den Ordner `public` im bestehenden Cloudflare-Worker `obst-party` über „Neue Bereitstellung“ als statische Dateien hochladen (kein Build-Schritt). Die Domain `obst.party` ist bereits verbunden. `_headers` setzt unter anderem `Cache-Control: no-store`. Cloudflare Web Analytics nicht aktivieren. Cloudflare-seitige Funktionen wie Challenges und Zugriffsprotokolle sind unabhängig vom Spielcode und müssen bei der tatsächlichen Bereitstellung geprüft werden. Am 4. Oktober 2026 über das Cloudflare-Dashboard veröffentlicht (Version `353240b2`). Unter https://obst.party wurden Spielstart, Pause und Zurücksetzen beim Neuladen erfolgreich geprüft.

Der Einstieg beginnt mit 65 Pixeln Fallgeschwindigkeit pro Sekunde und etwa 1,65 Sekunden Abstand zwischen Früchten. Das Tempo steigt alle 25 Sekunden in der Anzeige; die Fallgeschwindigkeit nimmt kontinuierlich und langsam zu. Faule Früchte erscheinen frühestens nach 45 Sekunden.

## Social Media und SEO

Am 4. Oktober 2026 im Worker `obst-party` veröffentlicht (Version `877d247c`). Enthalten: Open Graph, X/Twitter Large Image Card, Canonical, Meta-Description, Autor, robots.txt, sitemap.xml und JSON-LD (Person, WebSite, WebPage, VideoGame). Alle 19 gewünschten sameAs-URLs gehören zum Person-Knoten von Mario V.W.B.R. Obst. Das JSON-LD ist über einen exakten SHA-256-Hash in der Content Security Policy zugelassen; bei Änderungen muss dieser Hash mit aktualisiert werden.

Das Social-Bild liegt unter `public/og-image.jpg` (1200 × 630, ca. 169 KB). Erstellt mit dem integrierten Imagegen-Werkzeug; das Original liegt außerhalb des Uploadordners als `og-image-source.png`. Bildbrief: dunkler Arcade-Hintergrund #17172c, leuchtend grüner Titel „OBST.PARTY“ mit pinkem Punkt, Unterzeile „Obst fangen. Punkte sammeln.“, freundliche Kirschen, Zitrone, Apfel und Birne sowie ein lächelnder Korb; klare Retro-Gestaltung mit gut lesbarer Schrift und großzügigen Rändern.

Live geprüft: Meta-Tags, Canonical, Autorenname und sämtliche sameAs-URLs im ausgelieferten HTML, Bildabruf mit 1200 × 630 Pixeln, keine Browserfehler. Darstellung in einzelnen Social-Plattformen hängt zusätzlich von deren Abruf und Cache ab.

## Teilen-Menü (20. November 2026)

Am 20. November 2026 im bestehenden Worker `obst-party` veröffentlicht (aktive Version `9466bb35`): Im Kopfbereich öffnet „Teilen“ eine Auswahl nach dem Vorbild von spiders.fyi. Die sozialen Dienste sind alphabetisch sortiert: Bluesky, Facebook, Telegram, WhatsApp, X. Dazu kommen „Link kopieren“, E-Mail und das Geräte-Teilen-Menü. Der Link bleibt zur manuellen Auswahl sichtbar. Ohne Clipboard-Zugriff gibt es eine Kopier-Ausweichfunktion; ohne Web Share API zeigt das Menü einen Hinweis auf die anderen Möglichkeiten. Abbrechen des Geräte-Teilens erzeugt keine Fehlermeldung.

`sharing-menu.js` liest Canonical und OpenGraph-Titel der jeweiligen Seite. Dadurch wird auch in der lokalen Vorschau die öffentliche Adresse geteilt; Query-Parameter und Fragmente aus dem aktuellen Browseraufruf werden nicht übernommen. Die einzige öffentliche HTML-Seite ist derzeit `public/index.html`; `Alte-Seite` enthält ausschließlich archivierte Vorlagen und gehört nicht zur Veröffentlichung. Die vorhandenen OpenGraph- und X-Karten samt Bild bleiben erhalten und wurden erneut geprüft.

Das Menü lässt sich per Tastatur bedienen, mit Escape schließen und schließt beim Klick außerhalb oder beim Verlassen per Tab. Eine laufende Spielrunde pausiert beim Öffnen und wird anschließend bewusst über „WEITER“ fortgesetzt. Es werden keine Social-Media-Skripte, Tracker oder externen Icons geladen.

Prüfung: JavaScript-Syntax, alle Teilen-URLs mit Sonderzeichen, Canonical-Ausweichfunktion, Clipboard- und manuelle Kopierpfade, Geräte-Teilen einschließlich Abbruch und Fehler sowie Schließ- und Fokusverhalten in einem isolierten JavaScript-Test. Im integrierten Browser wurden Menü, Link-Kopie, Escape und Spielpause geprüft. Screenshot: `share-preview.jpg`. Eine echte schmale Bildschirmansicht ließ sich nicht prüfen: Die Viewport-Einstellung des integrierten Browsers wurde nicht angewendet. Native Betriebssystem-Teilen-Dialoge und die Vorschau-Caches der einzelnen Social-Dienste wurden nicht live geprüft.

`obst-party-share-update.zip` enthält den vollständigen Inhalt von `public` direkt im Archivstamm. Nach ausdrücklicher Nutzerfreigabe wurden die acht Dateien über den integrierten Browser im Cloudflare-Dashboard hochgeladen und veröffentlicht. Die erste Live-Prüfung zeigte eine clientseitige Sperre für den Dateinamen `share.js`; nach Umbenennung in `sharing-menu.js` und erneuter Veröffentlichung funktioniert das Menü auch live. Unter https://obst.party/ geprüft: alle acht Teilen-Optionen, alphabetische Reihenfolge der sozialen Dienste, korrekt kodierte öffentliche Seitenadresse, Link-Kopie mit Erfolgsmeldung, Escape und automatische Spielpause. Die OpenGraph-Tags wurden im ausgelieferten HTML bestätigt. Screenshot der veröffentlichten Seite: `share-live.jpg`.
