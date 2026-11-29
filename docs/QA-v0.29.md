# QA v0.29 — Performance Intelligence

- PASS: valid detail
- PASS: reconciliation
- PASS: food cost 30%
- PASS: beverage cost 20%
- PASS: prime cost 56%
- PASS: unreconciled categories no ratios
- PASS: missing cost not zero
- PASS: missing source invalid
- PASS: negative consumption invalid
- PASS: day compare
- PASS: mismatched hours no delta
- PASS: other territory excluded
- PASS: active excluded
- PASS: weekly pairs
- PASS: monthly count
- PASS: monthly subtotal
- PASS: leap February
- PASS: December boundary
- PASS: empty month N/D
- PASS: view report
- PASS: no manual data in historic

Totale 21 test modello/markup. Confronti per stessa giurisdizione, giorni archiviati, identico perimetro orario; coppie per misura esplicite. Mensile su giorni completi, 60 giorni di storico max. Dettaglio categorie/reparti manuale: due ripartizioni indipendenti, quadratura sul ricavo orario; consumi Food/Beverage distinti dagli acquisti. Prime Cost sul perimetro dichiarato. Nessuna attribuzione automatica alla cucina. Export JSON e stampa non testati in browser. Nessun aggiornamento normativo, nessuna certificazione.

## Audit di integrazione 29/11/2026

- 10/10 controlli mirati: blocco iniziale, rendering cockpit, schema, accessi ai report, archiviazione del dettaglio, reset giorno, coerenza settimana/mese, rendering settimana e performance, ID univoci nel markup Performance.
- 3/3 test aggiuntivi: current provisional details visible; current costs visible before archive; current excluded from period.
- Sintassi: 23 moduli in due gruppi (13+10), non concatenazione unica. Tentativo completo impedito da limite connettore.
- Due difetti preesistenti riprodotti: attività finale programmata alle 23:30 blocca GO/LIMIT prima del servizio; schema BA accetta snapshot non JSON e date storiche incongruenti. Vedere audit generale; non risolti in questo sprint. Browser reale, persistenza, stampa e download non verificati.
