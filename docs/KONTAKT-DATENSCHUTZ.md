# Impressum, Datenschutz und Kontaktformular

Stand: 10. Dezember 2026. **Mario hat am 10. Dezember 2026 beide Cloudflare-Anbindungen, die Veröffentlichung aller Angebote und eine echte Testnachricht an party@marioobst.com freigegeben. Die Veröffentlichung und Zustellprüfung laufen.**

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
- Der veröffentlichte Portal-Worker besitzt bisher nur ASSETS und fünf Spiele-Service-Bindings.

Die lokale `wrangler.jsonc` bereitet zwei zusätzliche Bindings vor: `CONTACT_EMAIL` als `send_email` mit festem `destination_address: party@marioobst.com` und `CONTACT_LIMIT` als Rate-Limit mit drei Anfragen je 60 Sekunden und Schlüssel. Namespace-ID: `2026121051`. Mario hat diese Änderungen freigegeben. Die Bindings werden zusammen mit dem Portal über Workers Builds veröffentlicht. DNS, Empfangsregeln und Plan bleiben unverändert. Eine echte, klar bezeichnete Testnachricht ist ausdrücklich freigegeben.

Veröffentlichungsablauf: alle sechs vollständigen Änderungen über die jeweiligen GitHub-Repositories und Workers Builds veröffentlichen, die neuen Bindings prüfen, eine klar bezeichnete Testnachricht an `party@marioobst.com` senden und den Zustellstatus im Cloudflare-E-Mail-Dienst prüfen. Erst dann ist der direkte Formularversand öffentlich bestätigt.

## FTP-Kopie

`FTP-Export/website/` und `obst-party-ftp.zip` enthalten die neuen Angaben. Die rein statischen Formulare öffnen einen E-Mail-Entwurf; die Schaltfläche heißt ausdrücklich „In E-Mail-App öffnen“. Sie rufen keine Worker-API auf und behaupten keinen direkten Versand. Die exportierten Datenschutzhinweise beschreiben diesen Ablauf und enthalten weiter allgemeine Hosting-Angaben für das jeweilige Zielhosting.

## Prüfung

Portal-Routing-, Formular- und Inhaltsprüfungen, bestehende Engine-/Speichertests aller Spiele, Paketprüfungen, FTP-Pfad-/Dateiprüfungen und Wrangler-Dry-Run. Lokaler Browserablauf im Portal und unter `/obstland/impressum` mit einer simulierten Zustellung, ausdrücklich ohne echte E-Mail. Die übrigen Spielpräfixe sind durch die Worker-Tests und Paketprüfungen abgedeckt.

Lokale Formularvorschau: `CONTACT_PREVIEW=1 npm run preview`. Der Testmodus speichert und versendet keine Nachrichten und kennzeichnet das Ergebnis ausdrücklich als lokale Vorschau. Ohne Testmodus schlägt das lokale Formular bei fehlenden E-Mail-/Rate-Limit-Bindings kontrolliert fehl.

Fachliche Quellen neben Marios Vorlagen: [Cloudflare Send bindings](https://developers.cloudflare.com/email-service/configuration/send-bindings/), [Email Sending Workers API](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/), [Rate Limiting API](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/), [Security Analytics und Aufbewahrungszeiträume](https://developers.cloudflare.com/waf/analytics/security-analytics/), [Data Processing Addendum](https://www.cloudflare.com/cloudflare-customer-dpa/).
