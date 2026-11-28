# QA v0.26 — Integrated Facility & Supply Management

- PASS: valid task
- PASS: no arbitrary default recurrence
- PASS: model required
- PASS: source required
- PASS: weekly dates
- PASS: one-off
- PASS: past start refused
- PASS: calendar 30 days
- PASS: overdue persists
- PASS: coffee count
- PASS: future log refused
- PASS: off-date log refused
- PASS: anomaly action required
- PASS: anomaly open
- PASS: critical flag
- PASS: review evidence required
- PASS: review preserves original
- PASS: review closes occurrence
- PASS: new week no auto completion
- PASS: schema valid
- PASS: duplicate record rejected
- PASS: authorized backup
- PASS: expired backup
- PASS: next day no opening

Totale 24 test modello. Integrazione e collaudo browser da verificare.

## Integrazione e verifica

18/18 controlli con DOM e localStorage simulati: avvio, blocco per apertura mancante, apertura autorizzata, blocchi GO/LIMIT per attività essenziali, STOP sempre consentito, stato manuale non aggira calendario, riesame, schema, calendario e apertura renderizzati, controlli 7/30 giorni, ID univoci, reset apertura, conservazione calendario, snapshot apertura, registro non duplicato, backup successivo. Sintassi concatenata 20 moduli PASS. Successivi 5 test mirati: filter isolates coffee; all view keeps other tasks; invalid distant past rejected; invalid distant future rejected; valid task retained across days. Totale 47 controlli (24 modello +18 integrazione +5 mirati); non è un test browser reale.

## Perimetro

14 categorie tra pulizie, consegne, rifiuti, caffè, sale, rigenerazione, capacità filtro, sostituzione, assistenza. Frequenze e modelli documentati, nessuna presunzione universale; calendario a 7/30 giorni e filtro caffè/acqua; ricorrenze indipendenti e arretrati persistenti; registrazioni e riesami conservati. Lettura litri manuale nel riscontro, non sensori né calcolo automatico di saturazione. Apertura con mandato, chiavi, presenza e validità temporanea, riconferma giornaliera. Attività essenziali aperte bloccano GO/LIMIT nel modello, altre aperte impediscono GO; non prova sicurezza. Fonti ufficiali e tecniche consultate: Reg. 852/2004 allegato II (https://eur-lex.europa.eu/eli/reg/2004/852), FSA MyHACCP prerequisiti (https://myhaccp.food.gov.uk/help/guidance/general-requirements-be-considered-each-prerequisite), BRITA Professional (https://eg.brita.net/professional-filters), La Marzocco ciclo pulizia (https://www.lamarzocco.com/it/en/app/support/cleaning-and-backflush/). Le ultime due sono esempi, non prescrizioni per tutti i modelli. Limiti 40 programmazioni/300 riscontri; modifica/cessazione controllata delle ricorrenze, notifiche, sensori, browser reale e report aggregati non implementati. Design approvato invariato. Anteprima v0.26, main v0.25.
