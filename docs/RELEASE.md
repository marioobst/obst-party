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

Veröffentlichung und abschließende Live-Prüfung werden nach dem Upload ergänzt. Keine Tests auf einem physischen Smartphone oder nativer Betriebssystem-Teilen-Dialoge. Die Browseransichten bilden schmale Viewports nach.
