# QA v0.22 — Control Room Design Gate

Riferimento: mockup approvato dall'utente 28/11/2026, screenshot v0.21, MANZO AI Web Production v1.3.0. Design token originali, fondo bianco, contrasto semantico, densità desktop, breakpoint 1250/980/620, focus visibile, reduced motion. Header, workspace, azione, KPI, radar e 4 pannelli analitici. Grafici solo da dati dichiarati (N/D neutro, nessuna copertura o sicurezza inventata). Mantiene tutti gli eventi, schede, controlli, archivi e giurisdizione. Il mockup non è un dato operativo; non riprodotti stati OK non documentati. Nessun nuovo motore o regola normativa.

## Prove statiche e di rendering HTML senza browser
- PASS: initial STOP
- PASS: four events preserved
- PASS: six operational groups
- PASS: one export control
- PASS: unknown gauge neutral
- PASS: zero valid
- PASS: ratio bounded
- PASS: HTML escape
- PASS: priority anchor
- PASS: scheduler access
- PASS: legal access
- PASS: unknown staff
- PASS: no false green sector
- PASS: calculated coverage
- PASS: staff actual
- PASS: history accessible

Totale 16. Sintassi moduli modificati PASS. Browser E2E, viewport reali, screen reader, persistenza e Lighthouse NOT TESTED (rete container non disponibile; repository accessibile via connettore). Script Hallmark, Impeccable e starter micro-app non eseguiti: non disponibili/verificati nel runtime. Gate G3 desktop approvato, mobile da verificare; G4 implementato; G5 parziale; G6 NO-GO fino a collaudo e autorizzazione di rilascio. Branch di anteprima, main invariato.

## Controlli aggiuntivi

- PASS — Sintassi concatenata di tutti i 16 moduli JavaScript, nell'ordine degli script.
- PASS — Avvio applicativo con DOM e localStorage simulati: stato iniziale valido, pannello scenario attivo, nuovo cockpit renderizzato, STOP presente, nessun ID duplicato nel markup generato. Non è un test browser.
- PASS — Contrasti teorici token testo/sfondo (formula WCAG): testo/bianco 17,07:1; blu/bianco 5,98:1; rosso/sfondo rosso 5,83:1; giallo scuro/sfondo giallo 6,22:1; verde/sfondo verde 5,92:1; grigio/sfondo neutro 5,72:1. Tutte le coppie campionate sopra 4,5:1. Non è un audit WCAG completo né prova della resa CSS effettiva.
- NOT TESTED — Rendering effettivo in browser: DNS del container non risolve GitHub; Chromium disponibile ma codice remoto non scaricabile da questo runtime. Rilascio pubblico non eseguito.
