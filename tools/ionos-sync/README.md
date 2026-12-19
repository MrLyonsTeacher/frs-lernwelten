# Lernpfade: Fortschritt auf dem IONOS-Webspace sichern

Damit Kinder auf jedem iPad dort weitermachen können, wo sie aufgehört haben, und damit die Lehrkraft den Stand der ganzen Klasse sieht.

## Was gespeichert wird

- Pro Kind nur ein **pseudonymer Code** wie `5B-07-K3QX` (Klasse, Nummer, 4 Prüfzeichen). Kein Name, keine E-Mail, keine IP-Adresse.
- Auf dem Server liegt nicht einmal der Code selbst, sondern nur ein Hash davon als Ordnername. Darin liegt pro Lernpfad eine kleine JSON-Datei mit den erledigten Schritten und Punkten.
- Welches Kind welchen Code hat, steht nur auf der Papierliste der Lehrkraft.
- Stände, die 120 Tage nicht mehr geändert wurden, löscht der Server automatisch (in `config.php` einstellbar).
- Nur die Lernwelten-Seite (`https://mrlyonsteacher.github.io`) darf speichern. Ein Code wird nur angenommen, wenn die Prüfzeichen stimmen.

## Einrichtung (einmalig, ca. 15 Minuten)

1. Im IONOS-Webspace einen Ordner anlegen, z. B. `frs-sync`. PHP 8 muss aktiv sein (Standard bei IONOS).
2. Diese Dateien hochladen: `api.php`, `admin.php`, `lib.php`, `.htaccess` und den Ordner `data/` mit seiner `.htaccess`.
3. `config.example.php` als **`config.php`** hochladen und ausfüllen:
   - `secret`: ein langes Zufallswort (mind. 32 Zeichen, z. B. aus einem Passwort-Generator). Danach nicht mehr ändern.
   - `admin_hash`: zuerst leer lassen, dann `https://DEINE-DOMAIN/frs-sync/admin.php?hash=1` öffnen, ein Passwort eingeben und den angezeigten Hash eintragen.
   - `classes`: Klassen und Anzahl der Codes, z. B. `'5B' => 28`.
4. `config.php` **nie** ins GitHub-Repo hochladen.
5. Claude die Adresse von `api.php` nennen (z. B. `https://www.example.de/frs-sync/api.php`). Claude trägt sie in `lernwelt/sync.js` ein. Erst dann erscheint in den Lernpfaden das Code-Feld.

## Im Unterricht

- `admin.php` → **Codekarten 5B** → drucken, ausschneiden, austeilen. Auf deiner eigenen Liste notieren: Nr. 7 = Name.
- Die Kinder tippen den Code **einmal** oben im Lernpfad ein. Danach wird nach jedem Schritt gespeichert (Anzeige „☁️ saved“).
- Anderes iPad? Code eintippen, der Stand kommt zurück.
- Leih-iPads: Beim Zurücksetzen über die Freigabe wird der Code mit gelöscht. Hat ein iPad noch den Stand eines anderen Codes, wird er beim Eintippen eines neuen Codes verworfen und nicht hochgeladen.
- `admin.php` → **Fortschritt 5B** zeigt pro Code und Lernpfad: erledigte Schritte, Punkte, letzte Änderung.

## Datenschutz-Hinweis für die Schule (Vorschlag)

> Für die Lernpfade in der Elternzeit wird der Lernfortschritt unter einem pseudonymen Code (ohne Namen) auf einem Webspace der Lehrkraft bei IONOS gespeichert (Serverstandort Deutschland – bitte im IONOS-Vertrag prüfen). Die Zuordnung Code ↔ Schüler/in liegt nur in Papierform bei der Lehrkraft. Gespeichert werden ausschließlich erledigte Aufgaben und Punktzahlen. Die Daten werden spätestens 120 Tage nach der letzten Änderung automatisch gelöscht.

Bitte mit der Schulleitung bzw. dem/der Datenschutzbeauftragten abstimmen, bevor die Codes ausgeteilt werden.
