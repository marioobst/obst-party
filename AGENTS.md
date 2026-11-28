# Projektvorgaben von Mario

## Neue Spiele

Für jedes neue Spiel gilt der am 27. November 2026 von Mario festgelegte Ablauf:

1. Ein eigener Projektordner innerhalb dieses Arbeitsbereichs.
2. Ein eigenes GitHub-Repository; Quellcode, Quellen und Einrichtung dort dokumentieren.
3. Automatische Veröffentlichung aus dem GitHub-Repository über Cloudflare Workers Builds einrichten und mit einem echten Commit bis zur erfolgreichen Veröffentlichung prüfen.
4. Das Spiel mit einer passenden Spielkarte in der Spieleübersicht auf https://obst.party/ verlinken.

Eigenständige Spiele-Repositories getrennt halten; ihre Git-Metadaten, Abhängigkeiten und Uploadarchive nicht versehentlich in das obst-party-Repository aufnehmen.

## Hosting

Für alle Website-Projekte ausschließlich Cloudflare Workers verwenden, niemals Cloudflare Pages. Vorgabe von Mario vom 24. November 2026.

## Browser

Für Browseraktionen ausschließlich den integrierten ChatGPT-Browser (In-App-Browser) verwenden. Weder Chrome noch andere externe Browser öffnen oder steuern. Falls eine Aufgabe dort nicht möglich ist, die Einschränkung erklären und Mario nach dem weiteren Vorgehen fragen; niemals selbstständig zu einem externen Browser wechseln.

## Öffentliche Spiele-Adressen

Seit Marios Vorgabe vom 28. November 2026 liegen alle Spiele unter eigenen Pfaden auf `https://obst.party/`. Keine öffentlichen workers.dev-Spieladressen und keine öffentlichen Versionsvorschauen. Eigene Repositories und Workers Builds beibehalten; Spiele intern über Service Bindings des obst-party-Workers einbinden. Canonical, OpenGraph, Navigation, Dateien und Teilen-URLs müssen den öffentlichen Spielpfad berücksichtigen.

## Spielnamen

Seit Marios Vorgabe vom 28. November 2026 beginnen alle Spielnamen mit „Obst“ (Großschreibung ist möglich). Aktuell: Obstfangen!, Obstgartenwache, Obst-Fusion, Obst-Rallye und OBST ’n PLOPP. Bestehende Repository-/Worker-IDs und lokale Speicherschlüssel beim Umbenennen erhalten; frühere öffentliche Pfade dauerhaft auf die neuen Adressen weiterleiten.

## Obstland

Seit 28. November 2026 gehört Obstland als sechstes Spiel hinzu: eigener Ordner und Repository `obstland`, öffentliche Adresse `/obstland`, private Service-Bindung `OBSTLAND`. Mario wünscht für dieses Spiel Ton standardmäßig an; hörbar nach der ersten bewussten Spielaktion und jederzeit abschaltbar. Die anderen Spiele behalten ihre Toneinstellungen.

## Vollständige Änderungen prüfen

Die Portal-CI prüft Pushes auf `main` und fertige Pull Requests nach `main`. Unvollständige Dateiübertragungen auf Arbeitszweigen sollen keine Paketprüfung auslösen. Einen Pull Request erst nach vollständiger Übertragung öffnen oder bis dahin als Entwurf führen; bei weiteren unvollständigen Übertragungen wieder in den Entwurfsstatus wechseln. Die Tests und Paketprüfungen selbst vollständig beibehalten. Dieses Auslösermuster auch für neue Spiele verwenden. Benachrichtigungen nicht pauschal abschalten und historische Fehlversuche nicht löschen.
