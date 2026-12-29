import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
import {AGENTS,PLACES,ACTIVITIES,PORTALS,activityFor,replyFor} from '../live3d.js';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('agents live in Pawverse 3D: own models, homes, plans',()=>{
  assert.deepEqual(AGENTS.map(a=>a.id),['cwel','debil','pedal','osaka']);
  assert.deepEqual(AGENTS.map(a=>a.kind),['puppygirl','deer','novelist','mofumofu']);
  for(const a of AGENTS){ assert.ok(a.home&&a.plan.length>=6&&a.lines.length>=4,a.id);
    for(let s=0;s<a.plan.length;s++){ const cur=activityFor(a,s);
      assert.ok(PLACES.some(p=>p.id===cur.place),cur.place); assert.ok(ACTIVITIES[cur.act],cur.act); } }
  const places=PLACES.map(p=>p.id);
  for(const id of ['restaurant','chapel','park','lab','stage','plaza'])assert.ok(places.includes(id),id);
  assert.equal(PORTALS.length,17);
  for(const id of ['bakery','tanks','pawlang','purble'])assert.ok(PORTALS.some(p=>p.id===id),id);
  assert.equal(new Set(PORTALS.map(p=>p.id)).size,17);
  assert.ok(PORTALS.some(p=>p.id==='pawlans'&&p.url.includes('antlerpaw.github.io/pawlans/')),'pawlans portal');
});
test('agents answer chat and wedding/restaurant exist',()=>{
  assert.match(replyFor(AGENTS[0],'cwel co robisz?'),/cwel/);
  assert.match(replyFor(AGENTS[3],'kiedy ślub?'),/ślub polikuli/);
  assert.match(replyFor(AGENTS[1],'gdzie jedzenie?'),/restauracja/);
  const src=read('live3d.js');
  for(const k of ['startWedding','feedLog','pawverseFollow','character(','snake/vendor/three.module.js','kaplica ślubów','restauracja'])assert.ok(src.includes(k),k);
  const h=read('index.html');
  for(const k of ['live3d.js','id="feed"','data-cam="cwel"','data-cam="osaka"','id="joy"'])assert.ok(h.includes(k),k);
});
test('phone UI does not occlude the world',()=>{
  const h=read('index.html');
  for(const k of ['id="feed-toggle"','#feed{display:none','#feed.open{display:flex}','flex-wrap:nowrap;overflow-x:auto','white-space:nowrap;overflow:hidden','#hint{display:none}','74dvh'])assert.ok(h.includes(k),k);
  const src=read('live3d.js');
  assert.ok(src.includes('innerWidth<640?44:36'));
  assert.ok(src.includes('camera.aspect<0.75?62:52'));
});
test('joystick and WASD are not inverted',()=>{
  const src=read('live3d.js');
  assert.ok(src.includes('let mz=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)'));
  assert.ok(src.includes('mz=-joyVec.y'));
  // movement input always brings the camera back to the player
  assert.ok(src.includes("if(followId!=='player') follow('player')"));
  // joystick vector is set on pointerdown too, not only on move
  assert.ok(src.includes('joy.setPointerCapture(jid); setJoy(e)'));
  // cache-bust so phones do not keep running the old inverted build
  assert.ok(read('index.html').includes('live3d.js?v='));
});
