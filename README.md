# OBST.PARTY

Die kleine Browser-Spielhalle von **Mario & Aik**.

- [Spieleübersicht auf obst.party](https://obst.party/)
- [Obstfangspiel](https://obst.party/obstfangen)
- [Gartenwache](https://gartenwache.marioobst.workers.dev/) mit [eigenem Repository](https://github.com/marioobst/gartenwache)

![Spieleübersicht auf obst.party](docs/spielhalle-desktop.jpg)

[Mobile Ansicht](docs/spielhalle-mobile.jpg)

Die Startseite bietet zwei große illustrierte Spielkarten. Das bisherige Obstfangspiel hat eine eigene Adresse und behält seine Spielregeln. Beide Spiele und alle Informationsseiten tragen denselben verspielten Footer mit Spieleauswahl, Impressum, Datenschutz, Mario & Aik und Quellen. Gartenwache hat zusätzlich einen Rückweg zur Übersicht im Kopfbereich. Informationslinks führen zu den Angaben des jeweiligen Angebots.

## Entwickeln

Node.js 22 oder neuer und für die Vorschau Python 3. Keine npm-Abhängigkeiten zum Bauen oder Spielen.

```sh
npm run check
npm run preview
```

Vorschau: `http://127.0.0.1:8787`. Nach Änderungen erneut bauen und neu laden. Die Vorschau bildet saubere HTML-Adressen und Sicherheitsheader nach.

```text
src/obstfangen.html   Spieloberfläche
src/information.mjs  Impressum, Datenschutz, Mario & Aik, Quellen
src/site.css         Responsive Oberfläche
src/arcade.css       Bisheriger Spielautomat
src/footer.mjs       Gemeinsamer Footer als statisches HTML
src/footer.css       Gemeinsame Footer-Gestaltung
src/author.json      Bereits veröffentlichte Autorenangaben
scripts/build.mjs    Öffentliche Seiten und CSP-Hashes
scripts/check.mjs    Prüfung des Veröffentlichungspakets
scripts/preview.py   Vorschau mit HTML-Routen und Headern
public/              Vollständiges Cloudflare-Uploadpaket
public/game.js       Bisheriges Canvas-Obstfangspiel
public/sharing-menu.js  Gemeinsames Teilen-Menü
docs/                Entstehung und Veröffentlichung
```

`public` wird mit versioniert, damit das manuell veröffentlichte Paket nachvollziehbar bleibt. Archivordner und der getrennte Gartenwache-Checkout gehören nicht in dieses Repository oder Uploadpaket.

## Spielen

Maus, Finger oder Pfeiltasten bewegen den Korb. Gute Früchte geben zehn Punkte. Verpasste Früchte und gefangenes faules Obst kosten ein Leben. Nach drei Fehlern endet die Runde. P oder Escape pausiert. Fensterwechsel und das Öffnen des Teilen-Menüs pausieren ebenfalls. Fortsetzen geschieht bewusst.

Gartenwache öffnet über einen normalen Link im selben Tab. Es wird vorher weder eingebettet noch vorgeladen. Auf der Übersicht laufen keine Spielschleifen.

## Datenschutz und Teilen

Keine Cookies, Analysen, Konten, Besuchertracking oder dauerhafte Speicherung auf obst.party. Spielstand und Toneinstellung des Obstfangspiels existieren nur im Arbeitsspeicher und werden beim Verlassen verworfen. Gartenwache bietet in seinem eigenen Ursprung eine freiwillige lokale Merken-Funktion; dessen Datenschutzhinweise erklären sie.

Teilen auf jeder Seite: Bluesky, Facebook, Telegram, WhatsApp, X (alphabetisch), Link kopieren, E-Mail und Geräte-Teilen. Verwendet werden Canonical und Seitentitel ohne Query oder Fragment. Soziale Dienste werden erst beim bewussten Link-Klick geöffnet. Jede Seite besitzt eigene OpenGraph- und X-Angaben sowie per CSP-Hash erlaubte strukturierte Metadaten. Dateien und Bilder kommen vom eigenen Ursprung.

## Cloudflare Workers

**Ausschließlich Workers, kein Cloudflare Pages.** Bestehender Worker: `obst-party`, verbundene Domain: `obst.party`. Beobachtbarkeit ist im Dashboard deaktiviert; keine Analytics hinzufügen. Cloudflare kann unabhängig davon technisch notwendige Verbindungsdaten verarbeiten.

Nach `npm run check` den vollständigen Inhalt von `public` über „Neue Bereitstellung“ im vorhandenen Worker hochladen. Nicht den Projektordner oder den Gartenwache-Checkout hochladen. Das ZIP muss die Dateien direkt im Archivstamm enthalten. `wrangler.jsonc` beschreibt Worker und Asset-Ordner für eine spätere CLI-Veröffentlichung mit bereits autorisierter Cloudflare-Anmeldung. Domain und vorhandene Routen bleiben im bestehenden Worker verwaltet.

GitHub Actions prüft bei Push und Pull Request das Veröffentlichungspaket. Die Übersicht wird derzeit per Dashboard-Upload veröffentlicht; ein GitHub-Push allein veröffentlicht sie noch nicht automatisch. Gartenwache verwendet seine eigene GitHub-Verbindung mit Workers Builds.

## Gemeinsamer Footer

`src/footer.mjs` und `src/footer.css` liegen identisch auch im Gartenwache-Repository. Änderungen müssen in beiden Repositories übernommen werden. Die Builds schreiben die Navigation direkt in jede HTML-Seite, einschließlich 404: Sie bleibt ohne JavaScript nutzbar. Rechtliche Informationen bleiben angebotsbezogen, daher sind diese Links relativ zum jeweiligen Ursprung.

## Herkunft und Prüfung

Eigenes Canvas-Spiel und lokal erzeugter Klang. Das vorhandene Obst-Social-Motiv und die Gartenwache-Illustrationen werden erneut verwendet; für dieses Update wurden keine neuen Rasterbilder erzeugt. Die Gestaltung ergänzt eigenes HTML, CSS und SVG. Bildherkunft: [ASSET-LICENSE.md](ASSET-LICENSE.md), [Gartenwache-Bilddokumentation](https://github.com/marioobst/gartenwache/blob/main/docs/ART.md).

Die Informationsseiten orientieren sich an Marios vorgegebenen mishmash.work-Seiten und wurden für obst.party angepasst. Die Dokumentation enthält keine Besucher oder Spielrunden. Andere Entwickler werden nicht automatisch benachrichtigt.

Prüfung: [docs/RELEASE.md](docs/RELEASE.md). Frühere Veröffentlichungen und ursprünglicher Obst-Bildbrief: [docs/HISTORY.md](docs/HISTORY.md).
