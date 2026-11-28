# QA v0.25 — Integrated Crew

- PASS: empty no presence
- PASS: empty not ready
- PASS: legacy new valid
- PASS: confirmed presence
- PASS: missing break
- PASS: relief counted distinct
- PASS: low flow
- PASS: manager relief
- PASS: not approved
- PASS: ready documented
- PASS: ES short break blocks
- PASS: unknown jurisdiction blocks
- PASS: absence uncovered
- PASS: substitution
- PASS: duplicate not ready
- PASS: import date only
- PASS: import no auto attendance
- PASS: outside date refused
- PASS: not generated refused
- PASS: wrong date invalid

Totale 20 test modello. Integrazione e collaudo browser da verificare.

## Integrazione

14/14 controlli con DOM e localStorage simulati: avvio senza piano, vecchio conteggio manuale non utilizzabile per GO, blocco prima del riesame, GO nel modello dopo riesame e altri requisiti, stati derivati, schema backup, pannello, conteggio, tabella pause, ID univoci, snapshot piano, reset giornaliero, backup successivo, invalidazione riesame al cambio di giurisdizione. Sintassi concatenata 19 moduli PASS. Ulteriore test aggiornamento live contatore nel pannello decisione: PASS. Totale 35 controlli (20 modello +14 integrazione +1 aggiornamento). Browser reale, persistenza effettiva, eventi DOM e responsive non testati.

## Perimetro

Importazione esplicita solo dal calendario generato del locale attivo e data scenario esatta; max 23 profili/postazioni, una fascia giornaliera per persona. Conferme non importate. Presenze distinte derivate da postazioni e risorse di cambio dichiarate presenti/idonee. Il piano non prova esecuzione pause, copertura di un fabbisogno non inserito, idoneità, riposo intergiornaliero o conformità legale; verifiche territoriali preesistenti, contratti ed eccezioni da verificare. GO/LIMIT richiedono riesame piano e condizioni esistenti, STOP sempre consentito. Giorno successivo nuovo piano; precedente nel dossier. I vecchi campi restano nel backup, non pilotano più GO. Al cambio di giurisdizione riesame invalidato. Agenda, manutenzione, rapporto aggregato e unificazione economica restano da integrare. Design invariato. Branch di anteprima; v0.24 in main.
