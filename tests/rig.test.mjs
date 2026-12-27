import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
import * as THREE from '../snake/vendor/three.module.js';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
globalThis.localStorage={getItem:()=>null,setItem:()=>{}};
eval(read('rig.js'));eval(read('emotes.js'));
const R=globalThis.PawRig,E=globalThis.PawEmotes;
test('rig: pełny szkielet kości i stawów, hierarchia',()=>{
 const {group,bones,parts}=R.create(THREE,{kind:'puppygirl'});
 for(const b of R.BONES)assert.ok(bones[b],'brak kości '+b);
 assert.equal(bones.elbowL.parent,bones.shoulderL);
 assert.equal(bones.wristR.parent,bones.elbowR);
 assert.equal(bones.kneeL.parent,bones.hipL);
 assert.equal(bones.ankleR.parent,bones.kneeR);
 assert.equal(bones.head.parent,bones.neck);
 assert.equal(bones.neck.parent,bones.chest);
 assert.equal(bones.chest.parent,bones.spine);
 assert.equal(bones.spine.parent,bones.hips);
 assert.equal(bones.tail3.parent,bones.tail2);
 assert.equal(parts.bones,bones);
 let meshes=0;group.traverse(o=>{if(o.isMesh)meshes++});
 assert.ok(meshes>=30,'meshów '+meshes);
 for(const kind of ['deer','novelist','mofumofu'])
  assert.ok(R.create(THREE,{kind}).bones.head,kind);
});
test('walk: kolana/łokcie/kręgosłup pracują, nogi w przeciwfazie',()=>{
 const {bones}=R.create(THREE,{});
 const samples=[0,.2,.4,.6,.8,1].map(t=>{R.walk(bones,t,1);
  return{hipL:bones.hipL.rotation.x,hipR:bones.hipR.rotation.x,
   kneeL:bones.kneeL.rotation.x,elbowL:bones.elbowL.rotation.x,
   spine:bones.spine.rotation.y,ear:bones.earL.rotation.x};});
 const rng=k=>Math.max(...samples.map(s=>s[k]))-Math.min(...samples.map(s=>s[k]));
 for(const k of['hipL','kneeL','elbowL','spine','ear'])assert.ok(rng(k)>.2,k+' '+rng(k));
 assert.ok(samples.some(s=>s.hipL>.4&&s.hipR<-.4),'przeciwfaza nóg');
 assert.ok(samples.every(s=>s.kneeL>=0),'kolano zgina się tylko do tyłu');
});
test('dance: każda emotka rusza łokciami/kolanami/kręgosłupem/uszyma',()=>{
 const {bones,parts}=R.create(THREE,{});
 for(const e of E.EMOTES){
  const vals=[0,.25,.5,.75,1].map(t=>{E.apply3D(parts,E.pose(e.id,t));
   return{el:bones.elbowL.rotation.x,kn:bones.kneeR.rotation.x,
    sp:bones.spine.rotation.y,ear:bones.earL.rotation.x,wr:bones.wristR.rotation.x};});
  const moved=['el','kn','sp','ear','wr'].reduce((a,k)=>
   a+Math.max(...vals.map(v=>v[k]))-Math.min(...vals.map(v=>v[k])),0);
  assert.ok(moved>.6,e.id+' moved '+moved);
 }
});
test('rig wpięty: metaverse + BR + lobby ładują rig.js',()=>{
 assert.ok(read('index.html').includes('rig.js'));
 assert.ok(read('modes/battle-royale.html').includes('rig.js'));
 assert.ok(read('modes/lobby.html').includes('rig.js'));
 assert.ok(read('live3d.js').includes('PawRig.create'));
 assert.ok(read('live3d.js').includes('PawRig.walk'));
 assert.ok(read('modes/battle-royale-3d.js').includes('bones.wristR'));
 assert.ok(read('modes/lobby.html').includes('PawRig.dance'));
});
