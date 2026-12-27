import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import{defaultMode,validateMode,compileScript,publishMode,loadModes,encodeMode,decodeMode}from'../modes/creative-core.js';
const store=()=>{let v={};return{getItem:k=>v[k]||null,setItem:(k,x)=>v[k]=x}};
test('templates valid + script compiles',()=>{for(const t of['coin-run','deer-dash','bone-build']){const m=defaultMode(t);assert.deepEqual(validateMode(m),[]);assert.ok(compileScript(m.script).rules.length)}});
test('script whitelist rejects code',()=>{assert.ok(compileScript('when start:\n eval("x")').errors.length);assert.ok(compileScript('score +1').errors.length)});
test('publish local + discover storage + code roundtrip',()=>{const s=store();const m=publishMode({...defaultMode(),title:'My <Mode>'},s);assert.equal(loadModes(s)[0].id,m.id);assert.equal(decodeMode(encodeMode(m)).title,'My <Mode>')});
test('editor + lobby integration',()=>{const html=fs.readFileSync(new URL('../modes/creative.html',import.meta.url),'utf8');const lobby=fs.readFileSync(new URL('../modes/lobby.html',import.meta.url),'utf8');
 for(const x of['CREATE A MODE','PLAYTEST','PUBLISH TO DISCOVER','PAWLANG SCRIPT'])assert.ok(html.includes(x),x);
 for(const x of['data-tab="create"','BY CREATORS','creatorShelf','creative.html?play='])assert.ok(lobby.includes(x),x)});
