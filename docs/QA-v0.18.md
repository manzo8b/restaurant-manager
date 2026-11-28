# QA v0.18 — Scenario Command Center

La simulazione 01 diventa la vista iniziale, Bistrot resta separato. Semafori testo + colore, rosso per criticità bloccanti e anomalie dichiarate, giallo per criticità operative e verifiche, verde per riesame documentato, grigio per dati assenti. Il riepilogo GO verde richiede tutte le schede del presidio dichiarate verificate e decisione compatibile; il motore economico precedente rimane distinto e non costituisce autorizzazione. Registro ordinato e navigazione ad ancore. Presidio sintetico della simulazione, non integrazione analitica turni/agenda/cassa. Anomalie riportate, verifiche quotidiane azzerate. Compatibilità opzionale schema 2.

## Test unitari
- PASS: 2 rosse 2 gialle
- PASS: STOP prioritario
- PASS: dati mancanti non verdi
- PASS: riesame senza evidenza non verde
- PASS: contenimento non verde
- PASS: riesame documentato verde
- PASS: schema nuovo
- PASS: verde privo evidenza non valido
- PASS: anomalia valida
- PASS: anomalia riportata
- PASS: verifica giornaliera azzerata
- PASS: GO completo verde
- PASS: STOP esplicito rosso

Totale 13. Sintassi verificata; browser, contrasto effettivo, persistenza e layout da collaudare.

Rifinitura finale: nome del ristorante rimosso; scenario 01 interamente fittizio, chiave baTwin conservata per compatibilità con archivi precedenti. GO e LIMIT ora richiedono anche evidenze di squadra e igiene; GO tutte le schede giornaliere. Non vengono cancellati i dati pregressi. Ulteriori test effettivamente eseguiti sul modello finale:
- PASS: initial red 2 yellow 2
- PASS: GO prevented with missing daily evidence
- PASS: LIMIT prevented before team and hygiene
- PASS: LIMIT with declared daily prerequisites
- PASS: GO all daily checks required
- PASS: GO green and calculated
- PASS: anomaly prevents GO
- PASS: anomaly persists
- PASS: daily evidence resets
- PASS: old data compatible
- PASS: STOP always allowed
Totale aggiuntivo 11.
