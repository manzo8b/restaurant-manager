# QA v0.19 — Multi-locale Command Center

Locale attivo sempre visibile, ruolo Direzione/Consulenza, saluto configurabile (default MARCELO quando non già impostato). Identità del marchio invariata. L1 conserva la chiave storica. Nuovi profili ricevono fresh(), chiavi distinte, nessuna copia dei dati del locale precedente; saluto iniziale copiato. Cambio locale salva prima l'archivio corrente; se lettura, quota o registro falliscono non sostituisce il locale. Backup separati, import confermato per locale, cancellazione del solo archivio attivo. Quadro portafoglio sintetico (giornate/criticità scenario); non database multiutente, non crittografia. Massimo 12 profili; quota del browser condivisa. Nessuna migrazione automatica di eventuali dati tra profili. Caso Bistrot e scenario 01 rimangono esercitazioni distinte all'interno di ogni profilo.

## Test modello puro
- PASS: default valido
- PASS: chiave legacy preservata
- PASS: secondo locale separato
- PASS: nome normalizzato
- PASS: registro iniziale immutato
- PASS: duplicato case insensitive
- PASS: nome mancante
- PASS: ruolo invalido
- PASS: switch esistente
- PASS: switch ignoto
- PASS: rinomina senza cambio chiave
- PASS: rifiuta profilo duplicato
- PASS: active inesistente
- PASS: rifiuta nome troppo lungo
- PASS: archivi isolati per chiave

Totale 15. Test di modello, non test browser o persistenza effettiva. Sintassi verificata. Integrazione analitica dei moduli nello scenario ancora aperta.
