# MANZO — Sprint 8.2 · People Management & Workforce Planning

Versione 0.6 · 28 novembre 2026 · prototipo didattico, dati sintetici.

## Base e perimetro

Estensione dell'HTML 8.1 v0.5. Preservati design Store, navigazione orizzontale, archiviazione schema 2 e chiave `manzo-toolkit-v02`, strumenti preesistenti. Riferimento didattico: MANZO-Handbook-A01-People-Management-v1.0, sezione indicatori e limiti. Nessun aggiornamento normativo svolto: il modulo non è un motore di compliance del lavoro.

## Funzioni

- Catalogo: 11 strumenti, nuovo modulo Pianificazione della squadra, aggiunta/rimozione da Il mio turno.
- Profili identificati da codice sintetico P01 ecc.; sei ruoli configurati nell'interfaccia, costo aziendale orario dichiarato, competenza per ruolo, formazione/affiancamento, evidenza e prossima verifica.
- Una postazione richiesta per persona e fascia. Ora inizio/fine stesso giorno, pausa in minuti, assegnatario, assenza per intero turno, sostituto, ore effettive e nota organizzativa. Rimozione del profilo bloccata quando referenziato.
- Rilevazione di postazioni scoperte, sovrapposizioni, sostituto uguale all'assente, assegnazioni durante assenze sovrapposte, competenze senza evidenza, ore effettive superiori al piano e tempi non validi.
- Indicatori: copertura qualificata per ore pianificate, assenze per ore originariamente previste prima delle sostituzioni, costo pianificato e consuntivo, produttività, labour cost, scostamento dal budget. Dati mancanti = N/D. Ricavi zero: percentuale del costo lavoro N/D.
- Dati integrati in backup, rapporto alla proprietà, export consegna turno. Collegamento dal briefing. Non riscrive il Prime Cost mensile né dichiara automaticamente GO.

## Formule e esempio

Ore nette previste = (fine − inizio − pausa)/60, in ore. Copertura qualificata = ore nette di postazioni assegnate senza conflitti con competenza osservata e relativa evidenza dichiarata / ore nette richieste × 100. È una variante prudenziale del rapporto di copertura, non prova del presidio minuto per minuto.

Assenze = ore nette previste delle postazioni con assenza intera / ore nette richieste × 100, a prescindere dalla sostituzione. Costo effettivo stimato = somma per postazione delle ore effettive × costo aziendale orario attribuito, arrotondato ai centesimi per postazione. Produttività = ricavi netti / ore effettive. Labour cost = costo attribuito / ricavi netti × 100. Scostamento = costo effettivo − budget.

Caso test, non standard di settore: 3 persone × 10 ore × 18 €/h = 540 €; ricavi 1.800 € → 60 €/h e 30%. Con sostituzione di una persona per 10 ore a 20 €/h → 560 €. Budget 600 € → −40 €. Assenze originarie 10/30 = 33,33%, copertura qualificata ripristinata 100%. Nessuna conclusione sulla liceità del turno d'esempio.

## Test effettivamente eseguiti

Chromium tramite Playwright con HTML caricato direttamente (`set_content`) e storage simulato. Esportazioni di piano, rapporto e consegna JSON scaricate e lette. Controllo schema backup, non nuova importazione end-to-end. Controllo overflow a 390, 768, 1024, 1440 px, ispezione visiva screenshot desktop e mobile. Test mirati, non nuova esecuzione integrale del precedente piano QA.

31 PASS nella suite finale. Un controllo intermedio contava anche il pulsante nel menu; il selettore del test è stato ristretto al briefing e l'intera suite finale rieseguita.

```text
PASS Catalogo 11 strumenti
PASS Selezione turno
PASS Modulo navigabile
PASS Valori iniziali non noti
PASS Focus e input preservati
PASS Copertura completa 30 ore
PASS Costo 540 produttività 60 labour 30%
PASS Competenza senza evidenza non conteggiata
PASS Assenza scoperta
PASS Sovrapposizione rilevata
PASS Nuovo profilo
PASS Sostituzione qualificata
PASS Pausa non valida
PASS Calcolo ripristinato
PASS Ricavi zero
PASS Schema backup precedente
PASS Schema esteso valido
PASS Backup invalido respinto
PASS Persistenza simulata
PASS Export piano reale
PASS Sintesi nel report
PASS Export rapporto integrato
PASS Collegamento briefing
PASS Export consegna integrato
PASS Regressione calcoli originali
PASS Blocco GO mantenuto
PASS Responsive 390
PASS Responsive 768
PASS Responsive 1024
PASS Responsive 1440
PASS Nessun errore JS
```

## Limiti aperti

Un giorno/turno per archivio, orari senza attraversamento mezzanotte, assenza per intero turno; pause senza posizionamento temporale. Non è un planner settimanale, rilevatore presenze, cedolino, sistema disciplinare o software di certificazione. Il costo è una stima gestionale attribuita, non costo contabile completo verificato. Nessuna verifica CCNL, riposi, minori, straordinari, attestazioni obbligatorie o sicurezza; i conflitti sono segnalazioni e il rapporto di copertura non rappresenta una valutazione di idoneità giuridica. La formazione è un registro sintetico con evidenza generale per profilo, non un fascicolo documentale per singola competenza. Nessuna integrazione automatica delle coperture nel GO/LIMIT/STOP. Nessuna persistenza reale dopo riavvio verificata; Safari, stampa completa, importazione end-to-end nuovo schema e multiutente restano da collaudare. Nessuna modifica al libro, a Risto-Lab o pubblicazione online.

## Passo successivo proposto

Sprint 8.3 — Financial Intelligence & Labour Cost Control: budget e consuntivi per periodo, food cost, prime cost, margini, scenari e riconciliazione delle basi temporali. Non trasferire automaticamente costo turno nel dato mensile.