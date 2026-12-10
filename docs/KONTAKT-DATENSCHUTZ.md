# Impressum, Datenschutz und Kontaktformular

Stand: 10. Dezember 2026. **Beide Cloudflare-Anbindungen sind aktiv. Portal und alle Spiele wurden nach Marios Freigabe über GitHub und Workers Builds veröffentlicht. Cloudflare bestätigt die echte Testnachricht an party@marioobst.com als „Zugestellt“.**

## Vorlagen und übernommene Angaben

[Impressum](https://marioobst.com/impressum) und [Datenschutz](https://marioobst.com/datenschutz) wurden im integrierten Browser geöffnet und ausdrücklich neu geladen. Beide Vorlagen nennen den 9. Dezember 2026 als Stand.

Für die Spielhalle und alle fünf getrennten Spiele-Repositories übernommen: Mario V.W.B.R. Obst, c/o Autorenglück #11126, Albert-Einstein-Str. 47, 02977 Hoyerswerda, Deutschland. Die öffentliche Zustellanschrift wird vom ständigen Aufenthalt getrennt beschrieben. Die Formulierung lautet „Landeshauptstadt Erfurt im Freistaat Thüringen, Deutschland“; „Landeshauptstadt Erfurt“ verlinkt auf `https://erfurt.life` in einem neuen Tab mit `noopener noreferrer`. Marios Telefonnummer und bisherige E-Mail-Adresse sind aus allen aktuellen Impressums- und Datenschutzseiten entfernt. Öffentlicher Kontakt und Formularempfänger: `party@marioobst.com`.

Die Datenschutzhinweise beschreiben Autorenglücks aktivierten Briefscan-Service einschließlich der laut Vorlage eingesetzten Proton-Dienste. Sie unterscheiden Spielzustände im Arbeitsspeicher, freiwillige lokale Speicherung, technische Cloudflare-Verarbeitung und Kontaktaufnahme. Die bestehenden Speicher- und Toneinstellungen der Spiele bleiben erhalten. Die Quellenhinweise und Lizenzen der Spiele werden nicht durch die allgemeine Urheberrechtsformulierung der Vorlage überschrieben.

## Formular und Datenfluss

Jedes Impressum enthält ein Formular: E-Mail und Nachricht erforderlich, Name freiwillig. Die gemeinsame Gestaltung und Browserlogik liegen pro Repository eigenständig vor. Das Portal verarbeitet ausschließlich POSTs an `/api/kontakt` und an denselben Pfad unter den fünf Spielpräfixen. Die privaten Spiele-Worker benötigen keine E-Mail-Bindings.

Der Worker prüft Herkunft, Methode, Inhaltstyp, tatsächliche Körpergröße, Feldlängen, doppelte/unbekannte Felder und ein verdecktes Spamfeld. Das Limit beträgt 5.000 Zeichen für die Nachricht, 100 für den freiwilligen Namen und 254 für die Antwortadresse. Maximal 64 KiB URL-encodierter Request berücksichtigen auch nicht-ASCII-Zeichen. Die Browserlogik verhindert doppelte Übermittlungen, bestätigt erst nach erfolgreicher Serverantwort und behält bei Fehlern die Eingaben.

Der Empfänger ist fest im Code und im Binding auf `party@marioobst.com` beschränkt. Technischer Absender ist `party@formular.marioobst.com` auf der bereits aktivierten Versanddomain. Die Besucheradresse wird ausschließlich als Reply-To übernommen; keine automatische Antwort an Dritte. Nachrichten werden als Klartext versendet. Es gibt keine Nachrichten-Datenbank, keine Inhaltsprotokollierung, keine Cookies und keinen CAPTCHA-Dienst. Ein SHA-256-Hash der technischen IP-Adresse dient ausschließlich als Schlüssel des kurzlebigen Anfragezählers. Cloudflares Rate-Limiting-API arbeitet näherungsweise je Standort; sie ist kein weltweites, strikt synchrones Kontingent.

Ohne JavaScript gibt es eine normale Formularübermittlung mit zugänglicher Ergebnis-/Fehlerseite. Die Content Security Policy erlaubt Formulare und Verbindungen nur zum eigenen Ursprung. Die bisherige Sperre aller Formularübermittlungen wurde entsprechend angepasst; fremde Skripte oder Dienste werden nicht freigegeben.

## Cloudflare: geprüft und freigegeben

Im Dashboard am 10. Dezember 2026 geprüft:

- `party@marioobst.com`: als Zieladresse verifiziert.
- `formular.marioobst.com`: E-Mail-Versand aktiviert, DNS konfiguriert.
- Konto kann an verifizierte Empfänger senden; kein Planwechsel vorgesehen.
- Workers Logs und Workers Traces für `obst-party`, `gartenwache`, `fruchtfusion`, `obst-rallye`, `obst-n-plopp` und `obstland`: jeweils deaktiviert.
- Der veröffentlichte Portal-Worker besitzt acht Bindings: ASSETS, fünf Spiele-Service-Bindings sowie CONTACT_EMAIL und CONTACT_LIMIT.

Die veröffentlichte `wrangler.jsonc` enthält `CONTACT_EMAIL` als `send_email` mit festem `destination_address: party@marioobst.com` und `CONTACT_LIMIT` als Rate-Limit mit drei Anfragen je 60 Sekunden und Schlüssel. Namespace-ID: `2026121051`. Beide Bindings wurden am aktiven Portal-Worker im Dashboard bestätigt. DNS, Empfangsregeln und Plan wurden nicht geändert.

## Veröffentlichung und Zustellnachweis

Alle sechs Workers Builds waren am 10. Dezember 2026 erfolgreich; die folgenden Versionen wurden im Cloudflare-Dashboard als aktiv bestätigt. Zeiten in Europe/Berlin:

| Angebot | GitHub-Commit auf main | Worker-Version | Veröffentlichung |
| --- | --- | --- | --- |
| Portal einschließlich Obstfangen! | `7248835` | `63843717` | 08:27:17 Uhr |
| Obst-Fusion | `bb82226` | `86afc8d1` | 08:28:44 Uhr |
| Obst-Rallye | `3e8cf49` | `e92caac9` | 08:29:54 Uhr |
| OBST ’n PLOPP | `eb1c12c` | `3ea2546f` | 08:30:48 Uhr |
| Obstland | `82e91cb` | `18c76455` | 08:31:41 Uhr |
| Obstgartenwache | `d7b2e43` | `56f9b3e2` | 08:35:13 Uhr |

Die vollständigen mehrteiligen Übertragungen für [Portal, PR #5](https://github.com/marioobst/obst-party/pull/5) und [Obstgartenwache, PR #2](https://github.com/marioobst/gartenwache/pull/2) wurden erst nach Abschluss zur Prüfung freigegeben und nach erfolgreichen CI-Prüfungen zusammengeführt. Bei den übrigen Spielen wurden jeweils alle Dateien in einem Commit veröffentlicht.

Eine einzige, ausdrücklich als technischer Zustelltest bezeichnete Nachricht wurde um 08:33 Uhr über das öffentliche Formular unter `https://obst.party/impressum` gesendet. Prüfkennung: `OBST-PARTY-KONTAKTTEST-2026-12-10-0733Z`. Das Formular bestätigte die Übergabe. Cloudflares E-Mail-Aktivitätsprotokoll bestätigte anschließend den Betreff „Neue Nachricht über OBST.PARTY“, Absender `party@formular.marioobst.com`, Empfänger `party@marioobst.com` und Status **„Zugestellt“**. Dies bestätigt die Annahme durch den empfangenden Mailserver; eine Lesebestätigung wurde nicht geprüft.

Alle zwölf öffentlichen Impressums- und Datenschutzseiten wurden nach Veröffentlichung im integrierten Browser geladen und auf neue Anschrift, Kontaktadresse, genaue Standortformulierung, Erfurt-Link mit neuem Tab und entfernte alte Kontaktdaten geprüft. Die sechs Impressumsformulare zeigen den jeweils passenden öffentlichen API-Pfad. Workers Logs und Traces waren weiterhin bei allen sechs Workern deaktiviert.

## FTP-Kopie

`FTP-Export/website/` und `obst-party-ftp.zip` enthalten die neuen Angaben. Die rein statischen Formulare öffnen einen E-Mail-Entwurf; die Schaltfläche heißt ausdrücklich „In E-Mail-App öffnen“. Sie rufen keine Worker-API auf und behaupten keinen direkten Versand. Die exportierten Datenschutzhinweise beschreiben diesen Ablauf und enthalten weiter allgemeine Hosting-Angaben für das jeweilige Zielhosting.

## Prüfung

Portal-Routing-, Formular- und Inhaltsprüfungen, bestehende Engine-/Speichertests aller Spiele, Paketprüfungen, FTP-Pfad-/Dateiprüfungen und Wrangler-Dry-Run. Lokaler Browserablauf im Portal und unter `/obstland/impressum` mit einer simulierten Zustellung, ausdrücklich ohne echte E-Mail. Die übrigen Spielpräfixe sind durch die Worker-Tests und Paketprüfungen abgedeckt.

Lokale Formularvorschau: `CONTACT_PREVIEW=1 npm run preview`. Der Testmodus speichert und versendet keine Nachrichten und kennzeichnet das Ergebnis ausdrücklich als lokale Vorschau. Ohne Testmodus schlägt das lokale Formular bei fehlenden E-Mail-/Rate-Limit-Bindings kontrolliert fehl.

Fachliche Quellen neben Marios Vorlagen: [Cloudflare Send bindings](https://developers.cloudflare.com/email-service/configuration/send-bindings/), [Email Sending Workers API](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/), [Rate Limiting API](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/), [Security Analytics und Aufbewahrungszeiträume](https://developers.cloudflare.com/waf/analytics/security-analytics/), [Data Processing Addendum](https://www.cloudflare.com/cloudflare-customer-dpa/).
