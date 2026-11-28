# QA v0.10 — Manager Guided Home

Design Store conservato. Saluto iniziale neutro, alias locale facoltativo (max 40 caratteri). Suggerimento deterministico calcolato da stati documentali già presenti; non basato sull'ora reale. Priorità STOP, criticità del caso dopo i controlli di apertura, percorso, revisione finale. Le tappe documentate non sono autorizzazioni operative. La guida non modifica lo stato delle verifiche. Il catalogo originale rimane. Schema 2 esteso con alias facoltativo.

## Test unitari del modello
- PASS: inizio apertura
- PASS: zero attività iniziali
- PASS: STOP prioritario
- PASS: criticità prioritaria dopo controlli
- PASS: imprevisto prioritario
- PASS: briefing incompleto
- PASS: apertura metadati mancanti
- PASS: decisione non coerente
- PASS: diario incompleto
- PASS: chiusura incompleta
- PASS: consegne incomplete
- PASS: rapporto assente
- PASS: percorso completo
- PASS: scostamento aperto
- PASS: RT non verificato
- PASS: CAPA aperta
- PASS: chiusura con azione aperta
- PASS: escalation non chiudibile

Totale 18. Test unitari della funzione guideModel, non collaudo browser. Navigazione, persistenza alias, stampa, layout responsive e import backup da verificare in browser. Nessuna modifica al generatore turni o agli altri moduli. GitHub Pages da attivare/verificare.
