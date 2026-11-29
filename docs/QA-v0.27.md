# QA v0.27 — Daily Management Report

- PASS: empty no total
- PASS: range
- PASS: partial not total
- PASS: sales 850
- PASS: budget 800
- PASS: delta 50
- PASS: weighted ticket
- PASS: labor hours 9
- PASS: cost 150
- PASS: peak 13
- PASS: explicit zero
- PASS: negative revenue
- PASS: decimal comma
- PASS: integer covers
- PASS: no dropping rows
- PASS: wrong date
- PASS: currency GBP
- PASS: no jurisdiction
- PASS: CSV totals
- PASS: zero budget percentage N/D

Totale 20 test modello. Integrazione e collaudo browser da verificare.

## Integrazione e perimetro

13/13 controlli mirati su rendering HTML con funzioni applicative e helper simulati (non avvio completo DOM): stato iniziale, link dashboard, schema scenario, righe orarie, totale, grafico, controlli export/stampa, laboratorio separato, dati operativi, ID univoci, snapshot rapporto, reset del giorno e validità backup. Sintassi concatenata di 11 moduli PASS; verifica statica route report/click/edit. Altri 5 test mirati: zero sales no peak; archive valid retrieved; invalid snapshot safe; archive view read-only; archive excludes absent reports. Totale 38 controlli (20 modello + 13 integrazione mirata + 5 archivio). Il tentativo di test completo 21 moduli ha raggiunto il limite del connettore: avvio completo, browser reale, download/stampa e persistenza effettiva non verificati.

Rapporto per locale/giornata civile, fasce orarie configurabili, 6 misure inserite manualmente, totali per misura solo con tutte le ore documentate; parziali espliciti. Valuta EUR/GBP congelata nel rapporto, nessun dato stimato riutilizzato come ricavo effettivo. Spesa media e valore medio conto ponderati; niente percentuali con denominatore zero; confronto budget, ore-persona e costo personale. CSV, JSON, stampa e consultazione archivio orario. Storico operativo nel dossier. Non collegato automaticamente al POS, non report fiscale, nessuna aggregazione dei laboratori. Report settimanale non incluso. Design bianco invariato. Anteprima di collaudo.


## Consolidamento v0.27.1 — 29/11/2026

- PASS: hourly labor rate weighted
- PASS: labor rate rendered
- PASS: archive CSV route uses original date
- PASS: archive JSON route uses original date
- PASS: CSV archived original totals
- PASS: zero hours no labor rate
Archiviazione con scrittura locale prima di sostituire lo stato in memoria; fallimento lascia intatto lo stato precedente. Sintassi verificata, test specifico di scrittura fallita da eseguire. Browser reale non disponibile (DNS GitHub nel container non risolto).