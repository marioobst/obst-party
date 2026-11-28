# Spieleübersicht – 27. November 2026

## Änderung

`/` wird zur Spieleauswahl. Das bisherige Obstfangspiel liegt unter `/obstfangen`, Gartenwache bleibt in seinem eigenen Cloudflare Worker. Gemeinsamer Footer auf allen sechs regulären Seiten, der 404-Seite und allen Gartenwache-Seiten. Rückweg von Gartenwache zu obst.party. Eigene Informationsseiten für obst.party, damit rechtliche Angaben und tatsächliches Speicherverhalten zusammenpassen.

Die Spielsimulationen wurden nicht geändert. Bestehende Bilder werden wiederverwendet. Keine neuen externen Bibliotheken, Tracker, Speicherfunktionen oder Laufzeitdienste.

## Beobachtete Prüfung

- `npm run check` erfolgreich: sieben HTML-Seiten, lokale Routen, identische Footer, eindeutige IDs, Canonicals, OpenGraph, alphabetische Teilen-Dienste, genaue JSON-LD/CSP-Hashes, Assetgrößen und lokal bleibende Spiellogik.
- Gartenwache: `npm run check` erfolgreich nach Übernahme des gemeinsamen Footers.
- Integrierter Browser: Übersicht bei 1280 und 390 Pixeln visuell geprüft; kein horizontaler Überlauf.
- Alle sieben obst.party-Seiten bei 320 Pixeln: kein horizontaler Überlauf, genau ein Footer, richtige Canonicals. Die vier Bilder auf Mario & Aik erfolgreich geladen.
- Auswahl öffnet das Obstfangspiel. Start funktioniert; Teilen pausiert die Runde. Link-Kopie meldet Erfolg und verwendet `https://obst.party/obstfangen`.
- Footer bei 320 Pixeln visuell geprüft, einschließlich Tastaturfokus. Dabei keine Browserfehler oder Warnungen.
- Gartenwache bei 390 Pixeln: kein horizontaler Überlauf, 44-Pixel-Bauplätze und sichtbarer Rückweg zur Übersicht.

## Veröffentlichung

Ziel: bestehender Cloudflare Worker `obst-party`, Domain obst.party. Vollständiger Inhalt von `public` als statisches Asset-Paket. Gartenwache wird durch seinen eigenen GitHub-/Workers-Build aktualisiert.

Am 27. November 2026 über den integrierten Browser im vorhandenen Worker veröffentlicht. Finale obst.party-Version: `835fe048` (Cloudflare meldet „Bereit“). Gartenwache-Update: `fd8477ed`, Build erfolgreich, GitHub-Commit `ba2aa5a`. GitHub Actions in beiden Projekten erfolgreich.

Live geprüft: alle regulären obst.party-Seiten mit richtigem Titel, Canonical, OpenGraph und genau einem gemeinsamen Footer; Spieleauswahl nach Gartenwache und Rückweg zur Übersicht; Obstfangspiel startet, Teilen pausiert die Runde und Link kopieren bestätigt den richtigen Spielseiten-Link. Bei der mobilen Live-Prüfung mit 390 Pixeln kein horizontaler Überlauf und keine Browserfehler oder Warnungen. Übersicht bei 1280 Pixeln vollständig visuell geprüft.

Alle sechs Gartenwache-Seiten einschließlich Fehlerseite liefern live denselben Footer wie obst.party aus. Die rechtlichen Links bleiben relativ zum jeweiligen Angebot. Die finale Garten-Spielkarte verwendet das vorhandene illustrierte Titelmotiv statt der leeren Spielfeld-Illustration; dekorative Footer-Blume überdeckt keinen Text.

Live-Screenshots: `spielhalle-desktop.jpg` und `spielhalle-mobile.jpg`. Keine Tests auf einem physischen Smartphone oder nativer Betriebssystem-Teilen-Dialoge. Die Browseransichten bilden schmale Viewports nach.


## Ergänzung: Obst-Rallye, 27. November 2026

Vierte Spielkarte mit eigenem Titelmotiv im Raster aus zwei mal zwei Karten auf dem Desktop, untereinander auf dem Handy. Das eigenständige Spiel liegt auf [obst-rallye.marioobst.workers.dev](https://obst-rallye.marioobst.workers.dev/) mit [eigenem GitHub-Repository](https://github.com/marioobst/obst-rallye) und automatischer Veröffentlichung über Cloudflare Workers.

Alle vier Titelbilder und Spielkarten wurden live geprüft. Bei 390 Pixeln gibt es keinen horizontalen Überlauf. Die neue Karte bis zum Spiel und der Rückweg zur Übersicht wurden tatsächlich benutzt. Der Footer verbindet nun alle vier Spiele; Informationslinks bleiben angebotsbezogen. Die Screenshots `spielhalle-desktop.jpg` und `spielhalle-mobile.jpg` zeigen den neuen Stand.

## Obstfangen! – neue Gestaltung, 28. November 2026

Eigene sonnige Obstgarten-Illustration, sechs gezeichnete Fruchtfiguren, Weidenkorb mit kleinen Fanganimationen, klarer Spielstand und Herzleiste. Neues Titelmotiv für die Spieleübersicht und OpenGraph. Große Lenktasten ergänzen Finger, Maus, Pfeiltasten und A/D. Großansicht, Spielhilfe und ruhigere Effekte; Ton ist zunächst aus. Regeln bleiben: zehn Punkte pro guter Frucht, drei Leben, zunehmendes Tempo. Keine neue Bibliothek, keine dauerhafte Speicherung oder Telemetrie. Hintergrundwechsel, Hilfe und Teilen pausieren; bewusstes Fortsetzen bleibt erforderlich.

Geprüft vor der Veröffentlichung:

- `npm run check`: neun Tests für die privaten Spielpfade sowie Prüfung aller sieben HTML-Seiten, Dateien, Footer, Canonicals, Teilen-Dienste und CSP erfolgreich. `node --check public/game.js` erfolgreich.
- Integrierter ChatGPT-Browser: Desktop 1280 × 900, Handy 390 × 844 und 320 × 740, Tablet 768 × 1024; Querformat-Großansicht 844 × 390. Keine externe Browsersteuerung. Kein horizontaler Überlauf in den überprüften Handyansichten; Lenktasten mindestens 46 Pixel hoch.
- Eine echte Frucht gefangen und zehn Punkte erhalten. Verpasste Früchte bis null Leben, Spielende und Neustart tatsächlich durchgespielt. Maussteuerung, Pfeiltaste, Pause, Fortsetzen, Hilfe, Teilen-Pause, Ton einschalten und ruhigere Effekte bedient. Großansicht geöffnet und mit Escape wieder verlassen.
- Keine Fehler oder Warnungen in der Browserkonsole. Alle sichtbaren Fruchtgrafiken geladen. Keine Prüfung auf einem physischen Touchgerät oder des nativen Betriebssystem-Teilen-Dialogs.
- Screenshots: [Desktop](obstfangen-desktop.jpg), [Handy](obstfangen-mobile.jpg). Vollständige Bildprompts: [OBSTFANGEN-ART.md](OBSTFANGEN-ART.md).

Veröffentlichung erfolgt über einen vollständigen Pull Request in `marioobst/obst-party` und den bestehenden automatischen Cloudflare-Workers-Build von `main`. Öffentliche Adresse bleibt https://obst.party/obstfangen. Die privaten Workers und deren ausgeschaltete workers.dev- und Vorschau-Adressen bleiben unverändert konfiguriert.

## Fünftes Spiel und Namen – 28. November 2026

**OBST ’n PLOPP** ergänzt die Spieleübersicht mit eigener illustrierter Karte und wird über einen eigenen privaten Worker eingebunden. Der gemeinsame Footer wurde in allen fünf Repositories ergänzt. Aktuelle Namen: Obstfangen!, Obstgartenwache, Obst-Fusion, Obst-Rallye und OBST ’n PLOPP.

Neue öffentliche Pfade `/obstgartenwache` und `/obst-fusion`; frühere Pfade werden mit HTTP 308 einschließlich Unterpfaden und Query weitergeleitet. Die zehn Gateway-Tests prüfen auch diese Weiterleitungen und alle vier privaten Spiele-Bindings. Repository-Namen, Worker-Namen und Speicherkennungen der bestehenden Spiele bleiben gleich. Neue Titelmotive, Canonicals, OpenGraph und Teile-Adressen verwenden die aktuellen Namen. Das Garten-Team aus Blumen bleibt erhalten.

Die schmalen Spielköpfe wurden im integrierten Browser bei 320 Pixeln geprüft. Dabei gefundene Überbreite des längeren Gartennamens und die getrennte alte Fusion-Überschrift wurden korrigiert. Für das neue Spiel stehen die detaillierten Prüfungen und Bildprompts in seinem eigenen Repository unter docs/RELEASE.md und docs/ART.md.
