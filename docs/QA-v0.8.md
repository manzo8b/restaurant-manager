# Sprint 8.4 — Cash & Administration v0.8

Laboratorio personale, soli dati sintetici. Fonti di progetto: A06 Cash Management; A07-B Administrative & Fiscal Management, revisione narrativa; approfondimento A07B Libro Mastro e Chiusura v1.0. Cassa condivisa con il turno; lotto POS e giornale indipendenti. Calcoli in centesimi. Giornale parametrico a conti prefissati, nessuna scrittura di assestamento automatica. Prima nota aggregata, non giornale liberamente compilabile. Singolo confronto documentale. Stato RT è una dichiarazione simulata, non esito di trasmissione reale; il campo precedente resta separato. Non è stato svolto un nuovo audit normativo.

## Test unitari eseguiti
- Contante atteso 370: PASS
- Scostamento −5: PASS
- POS atteso 2225: PASS
- POS quadrato: PASS
- Giornale Dare/Avere 4430: PASS
- Saldi Dare/Avere 2370: PASS
- Cassa mastro teorico 370: PASS
- Crediti POS azzerati: PASS
- Crediti POS prima dell'accredito: PASS
- Contante fisico mancante non diventa zero: PASS
- POS non accreditato non diventa zero: PASS
- Commissioni impossibili bloccano giornale: PASS
- IVA incoerente blocca giornale: PASS
- Documento incompleto: PASS
- Tre riferimenti e importi coerenti: PASS
- Differenza fattura: PASS
- RT dichiarato senza evidenza non documentato: PASS
- RT dichiarato con riferimento ed evidenza: PASS
- cent da input decimali: PASS
- importo negativo respinto: PASS
- schema valido: PASS
- schema incompleto respinto: PASS

Totale 22 verifiche. Test eseguiti sulla funzione matematica effettivamente serializzata in administration.js, non nel browser. Patch univoche; compatibilità strutturale con schema 2 (administration facoltativo). Da provare runtime, import/export effettivi, stampa (in particolare schede mastro espanse), persistenza e Safari. Non integra RT, POS, SdI o banche. Note legali e privacy mantenute.

Il campo RT originale resta modificabile esplicitamente, senza automatismi fra stato sintetico e fascicolo.
