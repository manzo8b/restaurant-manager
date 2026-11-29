'use strict';
(function(root){
const key='manzo.restaurant.session.v2',legacy=['manzo.restaurant.training.v1','manzo.restaurant.operations.v1','manzo.restaurant.reflections.v1'];
function validate(raw,engine,operational){
const data=typeof raw==='string'?JSON.parse(raw):raw;
if(!data||data.schema!==2)throw Error('Formato sessione non valido');
const state=engine.restore(JSON.stringify(data.state)),ops=operational.replay(data.ops,engine,state),reflections={};
if(!data.reflections||typeof data.reflections!=='object'||Array.isArray(data.reflections))throw Error('Riflessioni non valide');
for(const h of state.history){const value=data.reflections[h.eventId];if(value!==undefined){if(typeof value!=='string'||value.length>1200)throw Error('Riflessione non valida');reflections[h.eventId]=value}}
return {schema:2,state,ops,reflections};
}
function load(storage,engine,operational){
const current=storage.getItem(key);if(current!==null)return validate(current,engine,operational);
const [s,o,r]=legacy.map(k=>storage.getItem(k));return validate({schema:2,state:s===null?engine.initial():JSON.parse(s),ops:o===null?operational.initial():JSON.parse(o),reflections:r===null?{}:JSON.parse(r)},engine,operational);
}
function save(storage,data,engine,operational){const normalized=validate(data,engine,operational);storage.setItem(key,JSON.stringify(normalized));return normalized}
const api={key,legacy,validate,load,save};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.TrainingSession=api;
})(typeof globalThis!=='undefined'?globalThis:this);