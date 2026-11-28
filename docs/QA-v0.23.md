# QA v0.23 — International Food Safety & Hygiene Intelligence

Design v0.22 approvato e mantenuto. Registro dello scenario 01, sette aree operative. Riferimenti consultati 28/11/2026: EUR-Lex 852/2004 e 178/2002; Ministero della Salute controlli integrati; BOE RD 1021/2022; FSA food hygiene e guide SFBB/Safe Catering; Food Standards Scotland CookSafe. Fonti ufficiali collegate, distinte per territorio. Non imposta limiti legali automatici: l’utente indica riferimento, prodotto/processo, misura e limite applicabile. Una misura fuori limite dichiarato obbliga anomalia e azione; il riesame richiede nuovo riscontro, referente e destinazione/decisione. Anomalie aperte bloccano GO/LIMIT didattico, persistono tra giornate, record originali mantenuti. Nessuna assenza di anomalie equivale a sicurezza. Registro 160 voci, esportazione JSON; archivi separati per locale. Il registro non costituisce piano HACCP completo, validazione limiti, attrezzature o competenze, né integra automaticamente il laboratorio Bistrot. 

- PASS: superamento forza anomalia
- PASS: limite non documentato rifiutato
- PASS: limite assente rifiutato
- PASS: superamento senza azione rifiutato
- PASS: valore esatto incluso
- PASS: virgola decimale
- PASS: range invertito
- PASS: data invalida
- PASS: riesame incompleto rifiutato
- PASS: riesame precedente rifiutato
- PASS: riesame documentato
- PASS: record duplicati rifiutati
- PASS: anomalia blocca
- PASS: STOP consentito
- PASS: riporto anomalie
- PASS: backup valido
- PASS: storico contiene conteggio non duplicazione registro
- PASS: riesame rimuove blocco alimentare
- PASS: legacy compatibile

Totale 19. Sintassi e test modello; browser reale, persistenza, interazione e release da verificare.
