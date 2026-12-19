<?php
/* FRS Lernwelten – Sicherung der Lernpfade. Diese Datei als config.php kopieren und ausfüllen.
   config.php NIE ins GitHub-Repo hochladen – nur auf den IONOS-Webspace! */
return [
  // Langes Zufallsgeheimnis (mind. 32 Zeichen). Daraus werden die Schülercodes berechnet.
  // Wird es geändert, sind alle ausgegebenen Codes ungültig.
  'secret'         => 'HIER-EIN-LANGES-ZUFALLSGEHEIMNIS-EINTRAGEN',

  // Passwort für admin.php als Hash. Erzeugen: in admin.php?hash=1 ein Passwort eingeben und den angezeigten Hash hier eintragen.
  'admin_hash'     => '',

  // Nur diese Seite darf speichern (GitHub Pages der Lernwelten).
  'allowed_origin' => 'https://mrlyonsteacher.github.io',

  // Klassen und Anzahl der Codes pro Klasse (für die Code-Liste in admin.php).
  'classes'        => ['5B' => 30, '6A' => 30, '8A' => 30],

  // Daten werden nach so vielen Tagen ohne Änderung automatisch gelöscht (Datenschutz).
  'delete_after_days' => 120,
];
