# OBST.PARTY

Die kleine Browser-Spielhalle von **Mario & Aik**.

- [Spieleübersicht auf obst.party](https://obst.party/)
- [Obst-Rallye](https://obst.party/obst-rallye/) mit [eigenem Repository](https://github.com/marioobst/obst-rallye)
- [Obstfangspiel](https://obst.party/obstfangen)
- [Obst-Fusion](https://obst.party/obst-fusion/) mit [eigenem Repository](https://github.com/marioobst/fruchtfusion)
- [Obstgartenwache](https://obst.party/obstgartenwache/) mit [eigenem Repository](https://github.com/marioobst/gartenwache)

![Spieleübersicht auf obst.party](docs/spielhalle-desktop.jpg)

[Mobile Ansicht](docs/spielhalle-mobile.jpg)

Die Startseite bietet sechs große illustrierte Spielkarten. Das bisherige Obstfangspiel hat eine eigene Adresse und behält seine Spielregeln. Alle Spiele und alle Informationsseiten tragen denselben verspielten Footer mit Spieleauswahl, Impressum, Datenschutz, Mario & Aik und Quellen. Gartenwache hat zusätzlich einen Rückweg zur Übersicht im Kopfbereich. Informationslinks führen zu den Angaben des jeweiligen Angebots.

![Obstfangen – neue Gestaltung](docs/obstfangen-desktop.jpg)

[Obstfangen auf schmalem Bildschirm](docs/obstfangen-mobile.jpg)

## Eigenständiger FTP-Export

`npm run export:ftp` erzeugt `FTP-Export/website/` mit der Spielhalle, allen sechs Spielen und ihren Informationsseiten sowie `obst-party-ftp.zip`. Den gesamten Inhalt von `website` in einen beliebigen öffentlichen Webordner hochladen. Domain, Subdomain und Unterverzeichnis funktionieren mit demselben Paket. Auf dem Zielserver genügen statische Dateien und `index.html`; Node.js, Cloudflare und Rewrite-Regeln sind dort nicht erforderlich.

Zum Erzeugen werden Node.js 22+ und die fünf getrennten Spiele-Checkouts in diesem Arbeitsbereich benötigt. Der Export baut ihre lokalen Quellen neu, sammelt nur Veröffentlichungsdateien, verwendet relative Pfade und `.js`-Module und passt Teilen-Adressen im Browser an die aufgerufene Installation an. `npm run check:ftp` prüft das Paket; `npm run preview:ftp` bietet eine gewöhnliche statische Vorschau sowohl an der Wurzel als auch unter `/test/unterordner/spielhalle/`.

Für feste absolute Metadaten für Social-Media-Bots und eine Sitemap: `npm run export:ftp -- --url https://example.org/spielhalle/`. Ohne Zieladresse bleiben die Metadaten relativ und werden im Browser vervollständigt. [Uploadanleitung und Grenzen](docs/FTP-ANLEITUNG.txt). Exportordner und ZIP bleiben außerhalb der Git-Versionierung. Die bestehenden Workers-Konfigurationen und die Live-Veröffentlichung werden durch den Export nicht verändert.

## Entwickeln

Node.js 22 oder neuer. Keine npm-Abhängigkeiten zum Bauen oder Spielen.

```sh
npm run check
npm run preview
```

Vorschau: `http://127.0.0.1:8787`. Nach Änderungen erneut bauen und neu laden. Die Vorschau bildet saubere HTML-Adressen und Sicherheitsheader nach.

```text
src/obstfangen.html   Spieloberfläche
src/information.mjs  Impressum, Datenschutz, Mario & Aik, Quellen
src/site.css         Responsive Oberfläche
src/arcade.css       Obstgarten-Oberfläche und Großansicht
src/catch-fruits.mjs  Eigene SVG-Fruchtfiguren
src/catch-art.mjs     Auslieferung der Fruchtfiguren und Korbmotiv
src/footer.mjs       Gemeinsamer Footer als statisches HTML
src/footer.css       Gemeinsame Footer-Gestaltung
src/author.json      Bereits veröffentlichte Autorenangaben
scripts/build.mjs    Öffentliche Seiten und CSP-Hashes
scripts/check.mjs    Prüfung des Veröffentlichungspakets
scripts/preview.mjs  Vorschau mit privaten Spielpfaden und Headern
public/              Vollständiges Cloudflare-Uploadpaket
public/game.js       Canvas-Obstfangspiel und Bedienung
public/sharing-menu.js  Gemeinsames Teilen-Menü
docs/                Entstehung und Veröffentlichung
```

`public` wird mit versioniert, damit das Veröffentlichungspaket nachvollziehbar bleibt. Cloudflare baut die generierten Seiten vor jeder Veröffentlichung erneut. Archivordner und der getrennte Gartenwache-Checkout gehören nicht in dieses Repository oder Uploadpaket.

## Spielen

Maus, Finger, Pfeiltasten, A/D oder große Lenktasten bewegen den Korb. Gute Früchte geben zehn Punkte. Verpasste Früchte und gefangenes faules Obst kosten ein Leben. Nach drei Fehlern endet die Runde. P oder Escape pausiert. Fensterwechsel und das Öffnen des Teilen-Menüs pausieren ebenfalls. Fortsetzen geschieht bewusst. Eine Großansicht nutzt den verfügbaren Bildschirm. Hilfe erklärt die Regeln. Ton startet ausgeschaltet; „Ruhigere Effekte“ reduziert Partikel und Zierbewegung und berücksichtigt die Systemeinstellung. Alle Einstellungen bleiben nur für die aktuelle Seite.

Gartenwache öffnet über einen normalen Link im selben Tab. Es wird vorher weder eingebettet noch vorgeladen. Auf der Übersicht laufen keine Spielschleifen.

## Datenschutz und Teilen

Seit dem 10. Dezember 2026 sind die neue Autorenglück-Zustellanschrift, `party@marioobst.com` und ein kleines Kontaktformular für alle Angebote vorbereitet. Datenfluss, Schutzmaßnahmen, geprüfte Cloudflare-Einstellungen und der freigegebene Veröffentlichungsschritt stehen in [Kontakt und Datenschutz](docs/KONTAKT-DATENSCHUTZ.md). Die statische FTP-Kopie verwendet einen ausdrücklich als solchen bezeichneten E-Mail-Entwurf.

Keine Cookies, Analysen, Konten, Besuchertracking oder dauerhafte Speicherung auf obst.party. Spielstand und Toneinstellung des Obstfangspiels existieren nur im Arbeitsspeicher und werden beim Verlassen verworfen. Gartenwache, Fruchtfusion und Obst-Rallye bieten jeweils freiwillige lokale Merken-Funktionen mit getrennten Schlüsseln; deren eigene Datenschutzhinweise erklären sie.

Teilen auf jeder Seite: Bluesky, Facebook, Telegram, WhatsApp, X (alphabetisch), Link kopieren, E-Mail und Geräte-Teilen. Verwendet werden Canonical und Seitentitel ohne Query oder Fragment. Soziale Dienste werden erst beim bewussten Link-Klick geöffnet. Jede Seite besitzt eigene OpenGraph- und X-Angaben sowie per CSP-Hash erlaubte strukturierte Metadaten. Dateien und Bilder kommen vom eigenen Ursprung.

## Cloudflare Workers

**Ausschließlich Workers, kein Cloudflare Pages.** Bestehender Worker: `obst-party`, verbundene Domain: `obst.party`. Beobachtbarkeit ist im Dashboard deaktiviert; keine Analytics hinzufügen. Cloudflare kann unabhängig davon technisch notwendige Verbindungsdaten verarbeiten.

Seit dem 27. November 2026 ist der bestehende Worker direkt mit [marioobst/obst-party](https://github.com/marioobst/obst-party) verbunden. Änderungen auf dem Produktionsbranch `main` lösen automatisch einen Cloudflare-Workers-Build aus. Einzelne Dateien oder ZIP-Archive müssen nicht mehr im Cloudflare-Dashboard hochgeladen werden.

Konfiguration in Cloudflare unter **obst-party → Einstellungen → Builds**:

| Einstellung | Wert |
| --- | --- |
| Git-Repository | `marioobst/obst-party` |
| Produktionsbranch | `main` |
| Stammverzeichnis | `/` |
| Build-Befehl | `npm run check` |
| Bereitstellungsbefehl | `npx wrangler@4.169.0 deploy` |
| Überwachte Pfade | `*` (alle Änderungen) |
| Vorschau-Builds | ausgeschaltet |

`npm run check` erzeugt die Seiten, Metadaten und Sicherheitsheader und prüft das vollständige Paket. Nur wenn dieser Schritt erfolgreich ist, wird `public` vom bestehenden Worker veröffentlicht. Bei einem fehlgeschlagenen Build bleibt die bisherige Veröffentlichung erreichbar. `wrangler.jsonc` legt Worker-Name und Asset-Ordner fest; Domain und vorhandene Routen werden im bestehenden Worker verwaltet.

Der Ablauf für Änderungen: Dateien bearbeiten, lokal `npm run check` ausführen, committen und nach `main` pushen beziehungsweise einen Pull Request dorthin zusammenführen. Cloudflare baut und veröffentlicht automatisch. Status und Protokoll stehen im Worker unter **Bereitstellungen**; GitHub zeigt ebenfalls den Build-Status am Commit an. Ein lokaler, noch nicht gepushter Commit verändert die öffentliche Website nicht.

GitHub Actions prüft weiterhin Pushes und Pull Requests. Das ist eine zusätzliche Prüfung; der Veröffentlichungsschritt läuft in Cloudflare Workers Builds. Die vorhandene GitHub-Installation und das bestehende Build-Token wurden weiterverwendet. Zugangsdaten gehören nicht ins Repository. Gartenwache behält seine eigene Workers-Builds-Verbindung.

## Gemeinsamer Footer

`src/footer.mjs` und `src/footer.css` liegen identisch auch in den Gartenwache-, Fruchtfusion- und Obst-Rallye-Repositories. Die gemeinsame Fußzeile wird in der Spielhalle und allen fünf eigenständigen Spiele-Repositories übernommen. Die Builds schreiben die Navigation direkt in jede HTML-Seite, einschließlich 404: Sie bleibt ohne JavaScript nutzbar. Rechtliche Informationen bleiben angebotsbezogen, daher sind diese Links relativ zum jeweiligen Ursprung.

## Herkunft und Prüfung

Eigenes Canvas-Spiel und lokal erzeugter Klang. Für Obstfangen wurden ein eigenes Titelmotiv und ein ruhiger Obstgarten-Hintergrund erzeugt ([Prompts und Herkunft](docs/OBSTFANGEN-ART.md)). Fruchtfiguren verwenden die eigene SVG-Sprache von Fruchtfusion, der Korb wird als SVG beziehungsweise Canvas gezeichnet. Die Gartenwache-Illustrationen werden erneut verwendet; für Obst-Rallye wurde ein eigenes neues Titelmotiv erzeugt. [Bildherkunft und Prompt](https://github.com/marioobst/obst-rallye/blob/main/docs/ART.md). Die Gestaltung ergänzt eigenes HTML, CSS und SVG. Bildherkunft: [ASSET-LICENSE.md](ASSET-LICENSE.md), [Gartenwache-Bilddokumentation](https://github.com/marioobst/gartenwache/blob/main/docs/ART.md).

Die Informationsseiten orientieren sich an Marios vorgegebenen mishmash.work-Seiten und wurden für obst.party angepasst. Die Dokumentation enthält keine Besucher oder Spielrunden. Andere Entwickler werden nicht automatisch benachrichtigt.

Prüfung: [docs/RELEASE.md](docs/RELEASE.md). Frühere Veröffentlichungen und ursprünglicher Obst-Bildbrief: [docs/HISTORY.md](docs/HISTORY.md).


## Öffentliche Adressen seit 28. November 2026

Die Spiele sind unter https://obst.party/obstfangen, https://obst.party/obstgartenwache, https://obst.party/obst-fusion und https://obst.party/obst-rallye erreichbar. Auch Impressum, Datenschutz, Quellen, Bilder und Teilen-Adressen des jeweiligen Spiels liegen unter seinem Pfad.

Der Worker `obst-party` ist der öffentliche Einstieg und ruft die drei eigenständigen Spiele über interne Cloudflare Service Bindings auf. Die Spiele behalten ihre eigenen Repositories und automatischen Workers Builds; Aktualisierungen benötigen keinen neuen Build der Spielhalle. Alle vier Wrangler-Konfigurationen setzen `workers_dev: false` und `preview_urls: false`. Es werden keine öffentlichen Ersatzadressen oder externen Proxy-Fetches verwendet.

Spielstände verwenden denselben Ursprung obst.party und getrennte lokale Schlüssel je Spiel. Zuvor unter einer alten Worker-Adresse gespeicherte Daten werden durch den Ursprungswechsel nicht automatisch übertragen. Die Merken-Funktionen bleiben freiwillig. Ein neues Spiel erhält künftig ebenfalls einen obst.party-Pfad und einen ausschließlich intern erreichbaren Worker.

## Fünf Spiele und gemeinsame Namen – 28. November 2026

Neu: **[OBST ’n PLOPP](https://obst.party/obst-n-plopp)** mit eigenem Ordner `obst-n-plopp`, [Repository](https://github.com/marioobst/obst-n-plopp), drei illustrierten Welten und 30 Bubble-Puzzle-Levels. Code, Tests, Bildprompts, Speicherverhalten und Workers-Builds sind dort dokumentiert.

Auf Marios Wunsch beginnen die Spielnamen jetzt mit „Obst“. **Fruchtfusion heißt Obst-Fusion**, **Gartenwache heißt Obstgartenwache**. Sonnenblumen, Lavendel und Bienen bleiben das Team, das den Obstgarten schützt. Spielregeln und freiwillige Speicherstände dieser bestehenden Spiele werden nicht verändert.

| Spielname | Öffentlicher Pfad | Repository / interner Worker |
| --- | --- | --- |
| Obstfangen! | `/obstfangen` | `obst-party` |
| Obstgartenwache | `/obstgartenwache` | `gartenwache` |
| Obst-Fusion | `/obst-fusion` | `fruchtfusion` |
| Obst-Rallye | `/obst-rallye` | `obst-rallye` |
| OBST ’n PLOPP | `/obst-n-plopp` | `obst-n-plopp` |

Die früheren Pfade `/gartenwache` und `/fruchtfusion` leiten mit HTTP 308 einschließlich Unterseiten und Abfrageparametern auf die neuen Pfade weiter. Repository-Namen, interne Worker-Namen und bestehende Speicherschlüssel bleiben stabil. Der neue Worker wird über `OBST_N_PLOPP` ausschließlich intern aufgerufen. Öffentliche workers.dev-Adressen und Versionsvorschauen bleiben für alle Spiele ausgeschaltet.

Die gemeinsame Fußzeile verbindet alle fünf Spiele. Alle Informationsseiten, Canonicals und Teilen-Adressen verwenden die aktuellen öffentlichen Pfade. Neue Titelbilder wurden als separate Dateien erzeugt; alte Motive bleiben für die nachvollziehbare Projektgeschichte erhalten.

## Obstland – 28. November 2026

Sechstes Spiel: [Obstland](https://obst.party/obstland), eigener Ordner `obstland/` und eigenes öffentliches Repository [marioobst/obstland](https://github.com/marioobst/obstland). Ein eigenes Sechs-mal-sechs-Aufbau-Puzzle mit sieben Tagen, zugbasierten Nächten, vier Dorfgebäuden und zwei Spielarten. Eigene Musik und Effekte sind auf Marios Wunsch standardmäßig an und starten nach der ersten bewussten Spielaktion. Quellen und Herkunft sind im Spiele-Repository dokumentiert. Neue interne Service-Bindung `OBSTLAND`; Worker- und Versions-URLs bleiben deaktiviert. Übersicht, Sitemap und gemeinsamer Footer verbinden alle sechs Spiele.

## CI für vollständige Änderungen

Die Spieleübersicht wird bei Pushes auf `main` und bei fertigen Pull Requests nach `main` geprüft. Arbeitszweige können zunächst vollständig befüllt werden, ohne für jeden Zwischenstand einen fehlschlagenden Paketlauf zu starten. Entwurfs-Pull-Requests überspringen den Job; „Ready for review“ startet ihn. Neuere Änderungen ersetzen noch laufende Prüfungen desselben Zweigs beziehungsweise Pull Requests. Routingtests und das vollständige Veröffentlichungspaket werden unverändert mit `npm run check` geprüft. Cloudflare Workers Builds veröffentlicht weiterhin ausschließlich den Produktionsbranch `main`.

Die Erklärung zur GitHub-Fehlermail für den früheren Commit `1138d83` und die Abgrenzung zur erfolgreichen Veröffentlichung stehen in [docs/CI.md](docs/CI.md).
