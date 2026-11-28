# Vollständige Änderungen prüfen

28. November 2026. Mario erhielt eine GitHub-Fehlermail zum Zwischenstand `1138d83` auf `add-obstland`. [Betroffener Lauf #48](https://github.com/marioobst/obst-party/actions/runs/46137984606).

Alle zehn Routingtests waren erfolgreich. Die Paketprüfung meldete anschließend `AssertionError: /obstland-cover.jpg`: Die neue Spielkarte war bereits übertragen, ihr Titelbild zu diesem Zeitpunkt noch nicht. Das war ein tatsächlich unvollständiger Arbeitsstand während der Dateiübertragung. Die vollständige Übertragung, der abschließende Pull Request und der veröffentlichte Hauptzweig waren danach erfolgreich; beispielsweise [Hauptzweig-Lauf #56](https://github.com/marioobst/obst-party/actions/runs/46138495273). Die fehlerhaften Zwischenstände wurden nicht veröffentlicht. Historische Fehlversuche bleiben nachvollziehbar.

Die bisherige Konfiguration `on: [push, pull_request]` prüfte jeden Push auf jedem Arbeitszweig und dadurch auch diese unvollständigen Übertragungen. Die Korrektur beschränkt Push-Prüfungen auf `main`. Pull Requests nach `main` werden beim Öffnen, Aktualisieren, Wiederöffnen und bei „Ready for review“ geprüft, solange sie keine Entwürfe sind. Erst vollständig übertragen, dann einen fertigen Pull Request öffnen; bei weiterer unvollständiger Übertragung den Pull Request als Entwurf führen. Neuere Prüfungen ersetzen ältere noch laufende Prüfungen desselben Zweigs beziehungsweise Pull Requests.

Die vorhandenen Routingtests und Paketprüfungen bleiben vollständig erhalten. Es werden weder GitHub-Benachrichtigungen pauschal abgeschaltet noch Fehler in ein erfolgreiches Ergebnis umgewandelt. Workers Builds bleibt mit `main` verbunden und muss `npm run check` erfolgreich abschließen, bevor es veröffentlicht. Öffentliche Worker-Adressen und Vorschauen bleiben deaktiviert.

Der frühere Lauf enthielt außerdem eine Warnung zum veralteten Node-20-Laufzeitsystem der Actions `checkout@v4` und `setup-node@v4`. Die offiziellen Projekte dokumentieren inzwischen `checkout@v7` und `setup-node@v7`; der Portal-Workflow verwendet diese aktuellen Hauptversionen. Die Anwendung wird weiterhin mit Node.js 22 geprüft. Tokenpersistenz beim Checkout und unnötiges Paketmanager-Caching sind ausgeschaltet; die Tokenberechtigung bleibt `contents: read`.

Primärquellen: [actions/checkout](https://github.com/actions/checkout), [actions/setup-node](https://github.com/actions/setup-node).
