import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
const h=fs.readFileSync(new URL('../modes/lobby.html',import.meta.url),'utf8');
test('emote wheel dances party models',()=>{
 for(const k of ['emotewheel','EMOTES','playEmote','toggleEmotes','dance-pawwave','dance-spin','dance-bounce','dance-wiggle','dance-bow','dance-aura','EMOTE [B]'])assert.ok(h.includes(k),k);
});
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const store={};
globalThis.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v};
eval(read('emotes.js'));
const E=globalThis.PawEmotes;
test('emote catalog: 8 dances, distinct patterns/bpm/music',()=>{
 assert.equal(E.EMOTES.length,8);
 assert.equal(new Set(E.EMOTES.map(e=>e.pattern)).size,8);
 for(const e of E.EMOTES){assert.ok(e.bpm>=80&&e.bpm<=140,e.id);assert.equal(e.notes.length,8,e.id);assert.ok(e.icon&&e.rarity);}
});
test('pose actually dances: joints move over time, patterns differ',()=>{
 for(const e of E.EMOTES){
  const ps=[0,.17,.34,.51,.68,.85,1.02].map(t=>E.pose(e.id,t));
  const a=ps[0],b=ps[3];
  const rng=f=>Math.max(...ps.map(f))-Math.min(...ps.map(f));
  const moved=rng(p=>p.armL.x)+rng(p=>p.armR.z)+rng(p=>p.bob)+rng(p=>p.legL)+rng(p=>p.head.x);
  assert.ok(moved>0.25,e.id+' moved '+moved);
  for(const p of[a,b])for(const v of[p.bob,p.lean,p.squash,p.armL.x,p.armR.z,p.legL,p.head.x,p.tail])assert.ok(Number.isFinite(v),e.id);
 }
 // spin emotes rotate, wag does not
 assert.ok(E.pose('puppy-spin',1).spin>5);assert.equal(E.pose('tail-wag',1).spin,0);
 // howl throws head back, dj bobs head down
 assert.ok(Math.min(...[0,.2,.4,.6,.8,1].map(t=>E.pose('victory-howl',t).head.x))<-0.4);
 assert.ok(Math.max(...[0,.2,.4,.6].map(t=>E.pose('dj-paw',t).head.x))>0.25);
});
test('apply3D writes joint rotations + css transform for lobby',()=>{
 const parts={armL:{rotation:{}},armR:{rotation:{}},legL:{rotation:{}},legR:{rotation:{}},head:{rotation:{}},tail:{rotation:{}}};
 const p=E.apply3D(parts,E.pose('tail-wag',0.3));
 assert.equal(parts.armL.rotation.x,p.armL.x);assert.equal(parts.tail.rotation.z,p.tail);
 assert.match(E.css('dj-paw',0.3),/translate\(-?[\d.]+px,-?[\d.]+px\) rotate\(-?[\d.]+deg\) scale\(1\.14,[\d.]+\)/);
});
test('ownership: free emotes open, pass/shop emotes locked until earned',()=>{
 store.pawverse=JSON.stringify({owned:['pink'],cosmetics:[]});
 let u=Object.fromEntries(E.unlocked().map(e=>[e.id,e.owned]));
 assert.equal(u['tail-wag'],true);assert.equal(u['bone-wave'],true);
 assert.equal(u['victory-howl'],false);assert.equal(u['aura'],false);
 assert.equal(E.play('victory-howl',{music:false}).ok,false);
 store.pawverse=JSON.stringify({owned:['pink','aura'],cosmetics:['br:Victory Howl Emote','music:DJ Paw Emote']});
 u=Object.fromEntries(E.unlocked().map(e=>[e.id,e.owned]));
 assert.equal(u['victory-howl'],true);assert.equal(u['aura'],true);assert.equal(u['dj-paw'],true);
 assert.equal(u['kiss-kiss'],false);
 assert.equal(E.play('dj-paw',{music:false}).ok,true);
 assert.equal(E.active().id,'dj-paw');E.stop();assert.equal(E.active(),null);
});
test('emotes tolerate damaged save/catalog inputs and keep safe defaults',()=>{
 for(const raw of ['null','[]','{"owned":null,"cosmetics":"x"}','{"owned":[null,{},"'+('x'.repeat(2000))+'"],"cosmetics":[{},"'+('y'.repeat(2000))+'"]}']){
  store.pawverse=raw;
  assert.doesNotThrow(()=>E.unlocked());
  assert.equal(E.unlocked().length,8);
  assert.equal(E.unlocked()[0].owned,true);
 }
 for(const id of [null,{},'x'.repeat(10000)])assert.doesNotThrow(()=>E.play(id,{music:false}));
 assert.doesNotThrow(()=>E.pose('tail-wag',NaN));
 assert.doesNotThrow(()=>E.css('tail-wag',Infinity,1e100));
 assert.doesNotThrow(()=>E.apply3D(null,null));
 const src=read('emotes.js').replace('];\n// Keep the authored catalog intact',
  ',null,{}, {id:"tail-wag",name:"'+('z'.repeat(5000))+'"}];\n// Keep the authored catalog intact');
 const sandbox={module:{exports:{}},localStorage:{getItem:()=>'{"owned":null,"cosmetics":null}'},globalThis:{},Math,Date,Number,Object,Array,String,RegExp,JSON,performance:{now:()=>0}};
 assert.doesNotThrow(()=>Function('window','module','localStorage','globalThis','Math','Date','Number','Object','Array','String','RegExp','JSON','performance',src)(undefined,sandbox.module,sandbox.localStorage,sandbox.globalThis,Math,Date,Number,Object,Array,String,RegExp,JSON,sandbox.performance));
 assert.equal(sandbox.module.exports.EMOTES.length,8);
});
test('wheel + dance wired in lobby, metaverse and BR',()=>{
 for(const p of['index.html','modes/lobby.html','modes/battle-royale.html'])
  assert.ok(read(p).includes('emotes.js'),p);
 const live=read('live3d.js');
 assert.ok(live.includes('PawEmotes.wheel')&&live.includes('PawEmotes.apply3D')&&live.includes('joinEmote'));
 const br=read('modes/battle-royale-3d.js');
 assert.ok(br.includes('PawEmotes.wheel')&&br.includes('PawEmotes.apply3D')&&br.includes('stopEmote'));
 assert.ok(br.includes('emoteYaw+Math.PI'),'BR emote camera must swing to the front');
 const lobby=read('modes/lobby.html');
 assert.ok(lobby.includes('PawEmotes.wheel')&&lobby.includes('PawEmotes.css')&&lobby.includes('id="emotebtn"'));
 assert.ok(lobby.includes('id="dancelabel"'),'lobby shows dancing emote name');
 assert.ok(read('locker.js').includes('PawEmotes.wheel'));});
test('emote button is a small round icon everywhere, no big EMOTE pill',()=>{
 const locker=read('locker.js');
 assert.ok(locker.includes('id="paw-emote"')&&locker.includes('width:28px;height:28px'),'locker badge emote 28px');
 assert.ok(!locker.includes('>EMOTE</button>'),'no EMOTE text pill in locker badge');
 const idx=read('index.html');
 assert.ok(idx.includes('id="emotebtn"')&&idx.includes('width:36px;height:36px'),'metaverse emote 36px');
 assert.ok(!idx.includes('💃 EMOTE'),'no EMOTE text in metaverse');
 const lobby=read('modes/lobby.html');
 assert.ok(lobby.includes('#emotebtn{position:absolute')&&lobby.includes('width:38px;height:38px'),'lobby emote 38px');
 assert.ok(!lobby.includes("'<span>EMOTE [B]</span>'"),'lobby emote icon only');
 const br=read('modes/battle-royale.html');
 assert.ok(br.includes('#emote{right:14px')&&br.includes('width:34px;height:34px'),'BR emote 34px');
 assert.ok(!/#emote\{[^}]*width:(4[26])px/.test(br),'BR emote not 42/46px anymore');
});
