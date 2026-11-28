# QA v0.17 — BA Digital Twin

Scenario richiesto: BA (acronimo non espanso), via turistica, 23 persone interpretate come organico, responsabile irreperibile, piastra guasta, piano terra allagato (causa ignota), mancata raccolta. Simulazione indipendente. Fonti: https://www.protezionecivile.gov.it/it/approfondimento/in-caso-di-alluvione/ e https://eur-lex.europa.eu/eli/reg/2004/852/oj?locale=it . Nessuna diagnosi o autorizzazione reale. Condizioni di riesame dichiarate dall'utente, non verificate dal software. Capacità, presenze e ricavi non inventati. Giorni progressivi, eventi persistenti, niente nuovi eventi automatici. Test unitari:
- PASS: default schema
- PASS: 4 open
- PASS: flood and opening block
- PASS: GO rejected
- PASS: STOP zero served
- PASS: LIMIT conditional
- PASS: GO requires all reviewed
- PASS: GO with evidence
- PASS: invalid evidence
- PASS: staff limit
- PASS: next date
- PASS: carry open
- PASS: daily reset
- PASS: archive valid
- PASS: invalid date
- PASS: missing demand unknown

Totale 16. Sintassi verificata. Non collaudati browser, persistenza reale, download o deployment. Nessuna integrazione automatica con gli altri strumenti, né calcolo costi o perdita effettiva.
