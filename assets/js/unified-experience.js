'use strict';
const UX_AREAS=[
['overview','Panoramica','Controlla priorità e situazione del locale.'],
['opening','Apertura e rischi','Imposta data e ora. Verifica le emergenze e le autorizzazioni prima del servizio.'],
['crew','Squadra e turni','Acquisisci il calendario, conferma le presenze, organizza i cambi e riesamina il piano.'],
['facility','Agenda e manutenzione','Programma e documenta le attività effettivamente dovute, incluse macchina del caffè e acqua.'],
['safety','Sicurezza alimentare','Registra verifiche, anomalie, azioni correttive e riscontri.'],
['decision','Decisione e servizio','Valuta capacità, domanda e condizioni di sicurezza. Documenta GO, LIMIT o STOP nel modello.'],
['admin','Economia e cassa','Registra cassa, POS, fatture e scadenze. Le vendite orarie si inseriscono nel rapporto, non qui.'],
['close','Chiusura e storico','Completa il rapporto giornaliero, verifica le attività ancora aperte ed archivia quando pronto.']
];
let uxArea='overview';
function uxRoute(id){if(typeof id!=='string')return null;if(id==='ba-cockpit')return 'overview';if(['ba-start-panel','ba-clock-panel','fac-opening'].includes(id)||/^ba-event-[0-3]$/.test(id))return 'opening';if(['io-crew-panel','ba-op-team','ba-op-breaks'].includes(id))return 'crew';if(['fac-panel','ba-ops','ba-op-clean','ba-op-agenda','ba-op-maintenance'].includes(id))return 'facility';if(id==='fs-panel')return 'safety';if(['ba-decision-panel','ba-stats'].includes(id))return 'decision';if(['fa-panel','ba-op-cash'].includes(id))return 'admin';if(id==='ba-history')return 'close';return null}
function uxReset(){uxArea='overview'}
function uxBar(){return '<nav class="ux-area-nav" aria-label="Percorso operativo dello scenario">'+UX_AREAS.map(([id,label])=>'<button class="btn secondary" data-ux-area="'+id+'" aria-pressed="'+(uxArea===id)+'">'+esc(label)+'</button>').join('')+'<button class="btn secondary" data-nav="report">Rapporti</button></nav>'}
function uxSection(id,markup){const x=UX_AREAS.find(a=>a[0]===id);if(!x)throw Error('Area sconosciuta');return '<section data-ux-panel="'+id+'" '+(uxArea!==id?'hidden':'')+' aria-label="'+esc(x[1])+'">'+(id==='overview'?'':'<div class="ux-context"><div><div class="eyebrow">SCENARIO 01 · '+esc(x[1])+'</div><p>'+esc(x[2])+'</p></div><button class="btn secondary" data-ux-area="overview">Torna alla panoramica</button></div>')+markup+'</section>'}
function uxSelect(id,focus=true){if(!UX_AREAS.some(x=>x[0]===id))return false;uxArea=id;if(page!=='home'){ccTab='ba';navigate('home')}else if(ccTab!=='ba'){ccSelect('ba');renderNav()}$('nav')?.classList.remove('open');$('menuToggle')?.setAttribute('aria-expanded','false');document.querySelectorAll('[data-ux-panel]').forEach(el=>{el.hidden=el.dataset.uxPanel!==id});document.querySelectorAll('[data-ux-area]').forEach(el=>{el.setAttribute('aria-pressed',String(el.dataset.uxArea===id))});if(focus)focusDestination(document.querySelector('[data-ux-panel="'+id+'"]'));return true}
function uxGo(id){const target=['ba-op-team','ba-op-breaks'].includes(id)?'io-crew-panel':id,area=uxRoute(target);if(!area)return false;uxSelect(area,false);focusDestination($(target)||document.querySelector('[data-ux-panel="'+area+'"]'));return true}
function uxLegacyNotice(){return '<section class="ux-legacy-notice"><strong>Laboratorio storico Bistrot</strong><p>Strumenti didattici separati: i dati qui inseriti non aggiornano lo scenario principale. Il generatore turni può alimentare la squadra dello scenario tramite importazione esplicita per data.</p><button class="btn secondary" data-ux-area="overview">Torna alla Control Room</button></section>'}
function uxMainNav(){return '<button class="nav-link" data-nav="home">Control Room</button>' + '<button class="nav-link" data-nav="report">Rapporti</button><button class="nav-link" data-cc-tab="legal">Fonti</button><button class="nav-link" data-cc-tab="tools">Laboratorio</button><button class="nav-link" data-cc-tab="support">Guida</button>'}
