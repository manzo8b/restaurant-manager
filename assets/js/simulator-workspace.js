'use strict';
(function(root){
const areas=['overview','turn','business','learning','legal'];
function valid(id){return areas.includes(id)}
function mount(doc){
const panels=[...doc.querySelectorAll('[data-sim-panel]')],nav=[...doc.querySelectorAll('[data-sim-nav]')];if(!panels.length)return;
let active='overview';
function go(id,focus=true){if(!valid(id))return false;active=id;for(const p of panels)p.hidden=p.dataset.simPanel!==id;for(const b of nav)b.setAttribute('aria-pressed',String(b.dataset.simNav===id));if(focus){const heading=panels.find(p=>p.dataset.simPanel===id)?.querySelector('h2');heading?.focus();heading?.scrollIntoView({block:'start'});}return true}
for(const b of nav)b.addEventListener('click',()=>go(b.dataset.simNav));
for(const b of doc.querySelectorAll('[data-sim-go]'))b.addEventListener('click',()=>go(b.dataset.simGo));
doc.addEventListener('manzo:legal-topic',()=>go('legal',false));go(active,false);
return {go,current:()=>active};
}
const api={areas:()=>areas.slice(),valid,mount};if(typeof module!=='undefined'&&module.exports)module.exports=api;else{root.SimulatorWorkspace=api;mount(document)}
})(typeof globalThis!=='undefined'?globalThis:this);