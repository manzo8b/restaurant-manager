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
