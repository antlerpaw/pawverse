import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
import vm from 'node:vm';
const ctx={};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL('../modes/matchmaking.js',import.meta.url),'utf8'),ctx);
const MM=ctx.PawMatchmaking;
const lobby=fs.readFileSync(new URL('../modes/lobby.html',import.meta.url),'utf8');

test('queue phases: searching -> found -> loading -> done',()=>{
 const q=MM.createQueue({mode:'br',partySize:1});
 assert.equal(q.tick(0).phase,'searching');
 assert.equal(q.tick(2700).phase,'found');
 const load=q.tick(4000);assert.equal(load.phase,'loading');assert.ok(load.tip);
 assert.equal(q.tick(99999).phase,'done');
 assert.equal(q.tick(99999).progress,1);
});
test('players fill toward target, party counts from start',()=>{
 const q=MM.createQueue({mode:'br',partySize:4});
 assert.equal(q.tick(0).players,4);
 assert.ok(q.tick(1500).players>4);
 assert.equal(q.tick(2700).players,20);
 assert.equal(MM.TARGETS.br,20);assert.equal(MM.TARGETS.rocket,8);
});
test('cancel stops queue',()=>{
 const q=MM.createQueue({mode:'snake'});q.tick(0);q.cancel();
 assert.equal(q.tick(100).phase,'cancelled');
});
test('lobby READY opens animated queue overlay with cancel + tips',()=>{
 for(const s of ['id="queue"','Searching for players','Match found','Loading island','qcancel','PawMatchmaking.createQueue','matchmaking.js',"get('queue')==='demo'"])
  assert.ok(lobby.includes(s),s);
 assert.ok(lobby.includes('@keyframes qfloat')); // loading animation
 assert.ok(lobby.includes('prefers-reduced-motion'));
});
test('other islands: every lobby mode target exists locally or is a district URL',()=>{
 const local={br:'modes/battle-royale.html',hybrid:'modes/hybrid.html',rocket:'modes/rocket-paw.html',
  snake:'snake/index.html',puppy:'puppy/index.html',pawlang:'pawlang/index.html',creative:'modes/creative.html'};
 for(const [id,file] of Object.entries(local))
  assert.ok(fs.existsSync(new URL('../'+file,import.meta.url)),id+' '+file);
 for(const d of ['paw-rhythm','pawcraft','bedwars','skyblock','aura-monster','pawlans'])
  assert.ok(lobby.includes('https://antlerpaw.github.io/'+d+'/'),d);
 // every mode has a queue target so matchmaking works on all islands
 for(const id of ['br','snake','puppy','hybrid','rocket','music','brick','bedwars','skyblock','aura','pawlans','pawlang'])
  assert.ok(MM.TARGETS[id]>0,id);
});
