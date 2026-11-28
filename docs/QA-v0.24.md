# QA v0.24

- PASS: saldo 370
- PASS: ammanco 5
- PASS: anomalia automatica
- PASS: zero
- PASS: vuoto N/D
- PASS: virgola
- PASS: negativo rifiutato
- PASS: azione obbligatoria
- PASS: termine precedente rifiutato
- PASS: cassa pareggio
- PASS: Scozia GBP
- PASS: NI GBP
- PASS: territorio ignoto
- PASS: POS pareggio
- PASS: accredito mancante
- PASS: fattura doppia differenza
- PASS: budget -1000
- PASS: prime cost 65
- PASS: residuo 900
- PASS: riesame senza riscontro
- PASS: riesame documentato
- PASS: duplicati
- PASS: scadenza riportata

Totale 23 test modello. Integrazione e collaudo browser da verificare.

## Integrazione

11/11 controlli con DOM e localStorage simulati: avvio scenario, schema backup valido, riporto eccezioni e scadenze, snapshot senza duplicazione registro, radar, registro, prima nota, identificativi univoci, 31 fonti complessive e filtri IT/NI. Sintassi concatenata 18 moduli PASS. Non test browser reale. Nuovi registri EUR/GBP per territorio, importi preesistenti invariati; nessuna aggregazione o aliquota automatica. Prima nota aggregata non è libro mastro; partita doppia preesistente separata. Fonti ufficiali e regimi da verificare caso per caso. Design v0.22 invariato. Pubblicazione su branch di collaudo.
