# Sprint 8.3 — QA v0.7

Caso di riferimento: MANZO Handbook, capitolo A05, conto economico gestionale, labour cost e break-even. Budget inizialmente pari al consuntivo (scelta didattica). Scenario volume/prezzo, costi variabili unitari e fissi costanti. Non sommare dati mensili al turno.

## Test unitari eseguiti sul modello finCalc

- foodOnlyPct: PASS
- beveragePct: PASS
- fbPct: PASS
- laborPct: PASS
- primePct: PASS
- variable: PASS
- fixed: PASS
- cm: PASS
- cmPct: PASS
- ebitda: PASS
- ebitdaPct: PASS
- ebit: PASS
- pretax: PASS
- net: PASS
- be: PASS
- beCovers: PASS
- beDaily: PASS
- beAfter: PASS
- productivity: PASS
- laborPerHour: PASS
- budgetEbitda: PASS
- scenarioEbitda: PASS
- scenarioDelta: PASS
- zero revenue N/D: PASS
- missing labor N/D: PASS
- invalid split labor: PASS
- invalid split food: PASS
- no positive contribution no break even: PASS
- price +5%: PASS
- volume +10%: PASS
- labor +10%: PASS
- budget variance: PASS
- negative input rejected: PASS
- invalid sensitivity: PASS
- invalid schema: PASS
- valid schema: PASS

Totale: 36 verifiche. Test eseguiti sul modello matematico effettivamente serializzato nel modulo finance.js. Non sono test browser, né di compatibilità runtime o sicurezza. Patch delle funzioni di integrazione controllate per corrispondenza univoca al sorgente v0.6; regressioni browser, backup reale, import/export, stampa e reset archivio da provare. Chiave e schema 2 mantenuti; campo financial facoltativo e validato per tipi/lunghezze. Non effettuata nuova validazione giuridica.

## Privacy

Avviso tecnico aggiunto. Fonti ufficiali: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages ; https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement ; https://eur-lex.europa.eu/eli/reg/2016/679/oj . Identità/contatto dedicato e valutazione dei trattamenti del gestore restano da confermare; non dichiarare conformità GDPR completa. Nessun dato reale nei test.
