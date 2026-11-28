# QA v0.12 — Manager Control Room

Home commerciale sostituita da sala di controllo compatta, tema chiaro MANZO. Quattro pannelli: controllo, progressi, strumenti, supporto. Motori esistenti, archivi, backup e note legali conservati. La telemetria è esclusivamente sintetica, derivata dallo stato locale. Il Prime Cost è mensile e separato dal turno. Il modello segnala categorie di anomalie, non un conteggio di singoli incidenti; non attribuisce conformità. Stato GO solo dichiarato e coerente con i controlli del modello. Nessun monitoraggio in tempo reale.

## Test unitari del modello priorità
- PASS: critical and cash and RT
- PASS: prior issue first
- PASS: no issues
- PASS: null cash stays unknown
- PASS: STOP
- PASS: LIMIT
- PASS: GO with unresolved events rejected for display
- PASS: GO valid
- PASS: invalid GO
- PASS: RT detailed declaration pending

Totale 10. Test puri; patch univoche per integrazione. Non collaudati browser, viewport, stampa, persistenza o accessibilità con tecnologie assistive. GitHub Pages da verificare. Il catalogo è mantenuto come pannello separato, non eliminato.

Rifinitura: pulsante avanzamento con attributo dedicato (evita ID duplicato), ritorno alla sala di controllo dopo archiviazione e accesso al footer completo dal pannello Supporto. Verifiche strutturali, non test browser.
