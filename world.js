// Pawverse Metaverse - one walkable world, every Antler & Paw game is a district.
// Original hand-drawn canvas art. Zero copied assets. PL / EN / SZ.
'use strict';
const PORTALS = [
  { id:'snake',    name:'Snake 3D',            icon:'S3', url:'snake/',                 color:'#22c55e', roof:'#14532d', desc:{en:'11,448 / 100,000 handcrafted modes', pl:'11 448 / 100 000 ręcznych trybów', sz:'c:S3 MD=11448'} },
  { id:'puppy',    name:'Puppygirl vs Jelenie',icon:'PJ', url:'puppy/',                 color:'#f472b6', roof:'#831843', desc:{en:'406 modes, bones vs the herd', pl:'406 trybów, kości kontra stado', sz:'c:PJ MD=406'} },
  { id:'bakery', name:'Bakery',              icon:'BK', url:'puppy/?mode=bakery-dawn-shift', color:'#f59e0b', roof:'#92400e', desc:{en:'Bakery Dawn Shift: croissants, bones, herd at the counter', pl:'Bakery Dawn Shift: croissanty, kości, stado przy ladzie', sz:'c:BK MD=NW'} },
  { id:'tanks', name:'Paw Tanks', icon:'PT', url:'tanks/', color:'#a3e635', roof:'#365314', desc:{en:'Drive and blast 5 deer tanks, touch + WASD', pl:'Jedz i rozwal 5 czolgow jeleni, touch + WASD', sz:'c:PT LV'} },
  { id:'purble', name:'Purble Paw Place', icon:'PP', url:'purble/', color:'#d63384', roof:'#831843', desc:{en:'Cake shop: orders, oven, decor, delivery, upgrades', pl:'Cukiernia: zamowienia, piec, dekor, dostawa, ulepszenia', sz:'c:PP LV'} },
  { id:'hybrid',   name:'Hybrid',              icon:'HY', url:'modes/hybrid.html',      color:'#a78bfa', roof:'#4c1d95', desc:{en:'Puppygirl snake: eat bones, grow', pl:'Puppygirl-wąż: jedz kości, rośnij', sz:'c:HY MD=NW'} },
  { id:'br',       name:'Battle Royale Paw',   icon:'BR', url:'modes/battle-royale.html',color:'#38bdf8',roof:'#0c4a6e', desc:{en:'20 fighters, loot, shrinking zone, build', pl:'20 zawodników, loot, strefa, budowanie', sz:'c:BR MD=NW'} },
  { id:'rocket',   name:'Rocket Paw',          icon:'RP', url:'modes/rocket-paw.html',  color:'#fb923c', roof:'#7c2d12', desc:{en:'Car soccer vs deer AI, first to 5', pl:'Samochodowa piłka, pierwszy do 5', sz:'c:RP MD=NW'} },
  { id:'bedwars',  name:'Bedwars',             icon:'BW', url:'https://antlerpaw.github.io/bedwars/',     color:'#ef4444', roof:'#7f1d1d', desc:{en:'Protect the bed, break theirs', pl:'Chroń łóżko, niszcz ich łóżka', sz:'c:BW LV'} },
  { id:'skyblock', name:'Skyblock',            icon:'SB', url:'https://antlerpaw.github.io/skyblock/',    color:'#facc15', roof:'#713f12', desc:{en:'Island, generator, Hypixel-style grind', pl:'Wyspa, generator, grind jak Hypixel', sz:'c:SB LV'} },
  { id:'pawcraft', name:'PawCraft',            icon:'PC', url:'https://antlerpaw.github.io/pawcraft/',    color:'#84cc16', roof:'#365314', desc:{en:'1:1 Minecraft mechanics goal, v0.8.0', pl:'Cel: mechaniki Minecraft 1:1, v0.8.0', sz:'c:PC V=0.8.0'} },
  { id:'rhythm',   name:'Paw Rhythm',          icon:'PR', url:'https://antlerpaw.github.io/paw-rhythm/',  color:'#e879f9', roof:'#701a75', desc:{en:'osu Standard/Taiko/Catch/Mania, .osz import', pl:'osu Standard/Taiko/Catch/Mania, import .osz', sz:'c:PR LV'} },
  { id:'aura',     name:'Aura Monster',        icon:'AM', url:'https://antlerpaw.github.io/aura-monster/',color:'#8b5cf6', roof:'#2e1065', desc:{en:'Climb stairs, farm aura, beat Daniel', pl:'Wspinaj się, farm aurę, pokonaj Daniela', sz:'c:AM LV'} },
  { id:'temple',   name:'TempleOS Paw',        icon:'TO', url:'https://antlerpaw.github.io/templeos-paw/',color:'#fde68a', roof:'#92400e', desc:{en:'Boot screen, terminal, HolyC flavour', pl:'Boot, terminal, klimat HolyC', sz:'c:TO LV'} },
  { id:'pawlans',  name:'PAWLANS',             icon:'PL', url:'https://antlerpaw.github.io/pawlans/',color:'#ff2e88',roof:'#4a0e2e',desc:{en:'Daily 5-letter PawLang word challenge by pedał, streak and lans', pl:'Codzienne 5-literowe wyzwanie słowne PawLang pedała, streak i lans', sz:'p:PL MD=NW'} },
  { id:'pawlang', name:'PawLang Modes', icon:'PW', url:'pawlang/', color:'#22c55e', roof:'#14532d', desc:{en:'PawLang to WASM 3D voxel arena', pl:'PawLang do WASM, arena 3D', sz:'c:PW LV'} },
  { id:'engine',   name:'Mezyk Engine Lab',    icon:'EN', url:'https://antlerpaw.github.io/mezyk-m4plus2-sim/',color:'#94a3b8',roof:'#1e293b',desc:{en:'M4+2 two-piston engine simulation', pl:'Symulacja silnika M4+2', sz:'c:EN LV'} },
];
const NPCS = [
  { name:'cwel',  color:'#f9a8d4', say:['c!PV','c+SZ','c:S3 MD=11340','woof!'] },
  { name:'debil', color:'#a9744f', say:['d!PV','d:DAO 3/4','d+MD'] },
  { name:'pedal', color:'#c084fc', say:['p!SZ','p:KP kp0','p!PV'] },
  { name:'Osaka, zdrajczyni DAO, która ustawiła profilowe AI', color:'#7dd3fc', say:['o!PV','o+MD','o:PI LV'] },
];
const I18N = {
  en:{enter:'Enter (E)', quest:'Quest: visit portals + collect bones', bones:'bones', visited:'districts', hint:'WASD / arrows / drag - E enter portal - 1-4 emote - Enter chat', near:'Portal:', chat:'Say something (SZ ok)...'},
  pl:{enter:'Wejdź (E)', quest:'Quest: odwiedź portale + zbieraj kości', bones:'kości', visited:'dzielnic', hint:'WASD / strzałki / przeciągnij - E portal - 1-4 emotka - Enter czat', near:'Portal:', chat:'Napisz coś (SZ ok)...'},
  sz:{enter:'c+MD', quest:'c?PV', bones:'BN', visited:'MD', hint:'WASD E 1-4', near:'c:MD', chat:'SZ...'},
};
const WORLD = { w: 2600, h: 1800, cx: 1300, cy: 900 };
PORTALS.forEach((p, i) => {
  const a = (i / PORTALS.length) * Math.PI * 2 - Math.PI / 2;
  p.x = WORLD.cx + Math.cos(a) * 980;
  p.y = WORLD.cy + Math.sin(a) * 640;
});
if (typeof module !== 'undefined') module.exports = { PORTALS, NPCS, I18N, WORLD };

if (typeof document !== 'undefined') {
  const cv = document.getElementById('world'), ctx = cv.getContext('2d');
  const hud = document.getElementById('hud'), panel = document.getElementById('portal-panel');
  const chatIn = document.getElementById('chat');
  let W = 0, H = 0;
  const resize = () => { W = cv.width = cv.clientWidth; H = cv.height = cv.clientHeight; };
  addEventListener('resize', resize);
  let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('pawverse-lang') || 'en';
  if (!I18N[lang]) lang = 'en';
  const save = JSON.parse(localStorage.getItem('pawverse') || '{"xp":0}');
  save.visited = save.visited || []; save.bones = save.bones || 0; save.skin = save.skin || '#f9a8d4'; save.name = save.name || 'puppy';
  const persist = () => localStorage.setItem('pawverse', JSON.stringify(save));
  const addXP = n => { save.xp = (save.xp || 0) + n; persist(); };
  const player = { x: WORLD.cx, y: WORLD.cy + 140, vx: 0, vy: 0, dir: 1, bubble: '', bubbleT: 0, emote: '', emoteT: 0 };
  const trail = [];
  const keys = {};
  let near = null, t = 0, joy = null, target = null;
  const npcs = NPCS.map((n, i) => ({ ...n, x: WORLD.cx + Math.cos(i * 1.7) * 260, y: WORLD.cy + Math.sin(i * 1.7) * 170, a: i * 1.7, sayI: 0, sayT: i * 2 }));
  const deer = Array.from({ length: 14 }, (_, i) => ({ x: 200 + (i * 173) % 2200, y: 200 + (i * 291) % 1400, a: i }));
  const bones = Array.from({ length: 26 }, (_, i) => ({ x: 180 + (i * 397) % 2240, y: 180 + (i * 263) % 1440, got: false }));
  const trees = Array.from({ length: 90 }, (_, i) => ({ x: 90 + (i * 521) % 2420, y: 90 + (i * 337) % 1620, s: 0.7 + (i % 5) * 0.16 }));

  function setLang(l) {
    lang = l; localStorage.setItem('pawverse-lang', l);
    document.querySelectorAll('[data-en]').forEach(e => { if (e.dataset[l]) e.textContent = e.dataset[l]; });
    chatIn.placeholder = I18N[l].chat;
    document.getElementById('hint').textContent = I18N[l].hint;
  }
  window.pawverseLang = setLang;
  window.pawverseSkin = c => { save.skin = c; persist(); };
  function enter(p) {
    if (!save.visited.includes(p.id)) { save.visited.push(p.id); addXP(25); }
    persist(); location.href = p.url;
  }
  window.pawverseEnter = () => { if (near) enter(near); };

  addEventListener('keydown', e => {
    if (document.activeElement === chatIn) {
      if (e.key === 'Enter') { player.bubble = chatIn.value.slice(0, 80); player.bubbleT = 4; chatIn.value = ''; chatIn.blur(); }
      return;
    }
    keys[e.key.toLowerCase()] = 1;
    if (e.key === 'Enter') { chatIn.focus(); e.preventDefault(); }
    if ((e.key.toLowerCase() === 'e' || e.key === ' ') && near) enter(near);
    const emotes = { 1: '♥', 2: '★', 3: '♪', 4: '!' };
    if (emotes[e.key]) { player.emote = emotes[e.key]; player.emoteT = 1.6; }
  });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = 0; });
  cv.addEventListener('pointerdown', e => { joy = { x: e.clientX, y: e.clientY }; target = null; });
  cv.addEventListener('pointermove', e => {
    if (!joy) return;
    const dx = e.clientX - joy.x, dy = e.clientY - joy.y, d = Math.hypot(dx, dy);
    if (d > 12) { player.vx = dx / d; player.vy = dy / d; }
  });
  addEventListener('pointerup', () => { joy = null; player.vx = player.vy = 0; });

  function dog(x, y, s, color, name, bubble) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 16 * s, 20 * s, 7 * s, 0, 0, 7); ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.ellipse(0, 0, 17 * s, 12 * s, 0, 0, 7); ctx.fill();           // body
    ctx.beginPath(); ctx.arc(15 * s, -10 * s, 10 * s, 0, 7); ctx.fill();              // head
    ctx.fillRect(6 * s, -26 * s, 6 * s, 14 * s); ctx.fillRect(17 * s, -26 * s, 6 * s, 14 * s); // ears
    ctx.strokeStyle = color; ctx.lineWidth = 5 * s; ctx.beginPath();
    ctx.moveTo(-16 * s, 0); ctx.quadraticCurveTo(-28 * s, -14 * s, -22 * s, -22 * s); ctx.stroke(); // tail
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(19 * s, -12 * s, 2 * s, 0, 7); ctx.fill();
    if (name) { ctx.font = `800 ${13 * s}px system-ui`; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(name, 0, -34 * s); }
    if (bubble) {
      ctx.font = `700 ${13 * s}px system-ui`; const w = ctx.measureText(bubble).width + 18;
      ctx.fillStyle = 'rgba(255,255,255,.94)'; ctx.beginPath(); ctx.roundRect(-w / 2, -72 * s, w, 26 * s, 10); ctx.fill();
      ctx.fillStyle = '#1e1b4b'; ctx.fillText(bubble, 0, -54 * s);
    }
    ctx.restore();
  }
  function deerDraw(x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#a9744f';
    ctx.beginPath(); ctx.ellipse(0, 0, 19 * s, 13 * s, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(17 * s, -13 * s, 9 * s, 0, 7); ctx.fill();
    ctx.strokeStyle = '#e8d8b0'; ctx.lineWidth = 3 * s; ctx.beginPath();
    ctx.moveTo(14 * s, -21 * s); ctx.lineTo(7 * s, -36 * s); ctx.moveTo(21 * s, -21 * s); ctx.lineTo(28 * s, -36 * s); ctx.stroke();
    ctx.restore();
  }
  function portalDraw(p, camX, camY) {
    const x = p.x - camX, y = p.y - camY, pulse = 1 + Math.sin(t * 3 + p.x) * 0.05;
    // district ground
    ctx.fillStyle = p.color + '33'; ctx.beginPath(); ctx.ellipse(x, y + 30, 170, 86, 0, 0, 7); ctx.fill();
    // building: walls + extruded roof (2.5D)
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y + 52, 96, 24, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#1f2430'; ctx.fillRect(x - 78, y - 58, 156, 110);
    ctx.fillStyle = p.roof; ctx.beginPath();
    ctx.moveTo(x - 92, y - 58); ctx.lineTo(x, y - 128); ctx.lineTo(x + 92, y - 58); ctx.closePath(); ctx.fill();
    // swirling portal door
    const g = ctx.createRadialGradient(x, y, 4, x, y, 52 * pulse);
    g.addColorStop(0, '#fff'); g.addColorStop(0.45, p.color); g.addColorStop(1, 'transparent');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, 40 * pulse, 54 * pulse, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = p.color; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, y, 40 * pulse, 54 * pulse, t, 0, 7); ctx.stroke();
    ctx.font = '900 26px system-ui'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(p.icon, x, y + 9);
    ctx.font = '800 19px system-ui'; ctx.fillText(p.name, x, y - 140);
    ctx.font = '600 13px system-ui'; ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillText(p.desc[lang], x, y + 78);
    if (save.visited.includes(p.id)) { ctx.fillStyle = '#fde68a'; ctx.font = '900 16px system-ui'; ctx.fillText('★', x + 66, y - 140); }
  }
  function frame() {
    requestAnimationFrame(frame);
    if (!W) resize();
    t += 1 / 60;
    // movement
    let mx = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
    let my = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
    if (!mx && !my && joy) { mx = player.vx; my = player.vy; }
    const d = Math.hypot(mx, my) || 1, speed = keys.shift ? 6.4 : 4.2;
    if (mx || my) { player.x += mx / d * speed; player.y += my / d * speed; player.dir = mx < 0 ? -1 : 1; }
    player.x = Math.max(40, Math.min(WORLD.w - 40, player.x));
    player.y = Math.max(40, Math.min(WORLD.h - 40, player.y));
    trail.unshift({ x: player.x - player.dir * 34, y: player.y + 8 });
    if (trail.length > 90) trail.pop();
    // bones
    bones.forEach(b => {
      if (!b.got && Math.hypot(b.x - player.x, b.y - player.y) < 38) { b.got = true; save.bones++; addXP(5); }
    });
    near = PORTALS.find(p => Math.hypot(p.x - player.x, p.y - player.y) < 150) || null;
    const S = W < 640 ? 0.58 : 1, VW = W / S, VH = H / S;
    const camX = Math.max(0, Math.min(WORLD.w - VW, player.x - VW / 2));
    const camY = Math.max(0, Math.min(WORLD.h - VH, player.y - VH / 2));
    ctx.save(); ctx.scale(S, S);
    // ground: checker meadow + plaza + paths to portals
    ctx.fillStyle = '#2f6b3a'; ctx.fillRect(0, 0, VW, VH);
    ctx.fillStyle = 'rgba(255,255,255,.045)';
    for (let gx = -camX % 96; gx < VW; gx += 96) for (let gy = -camY % 96; gy < VH; gy += 96)
      if (((gx + camX) / 96 + (gy + camY) / 96) % 2 < 1) ctx.fillRect(gx, gy, 96, 96);
    ctx.strokeStyle = 'rgba(253,230,138,.4)'; ctx.lineWidth = 26; ctx.lineCap = 'round';
    PORTALS.forEach(p => { ctx.beginPath(); ctx.moveTo(WORLD.cx - camX, WORLD.cy - camY); ctx.lineTo(p.x - camX, p.y - camY); ctx.stroke(); });
    ctx.fillStyle = '#7c5a36'; ctx.beginPath(); ctx.ellipse(WORLD.cx - camX, WORLD.cy - camY, 300, 190, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#97744a'; ctx.beginPath(); ctx.ellipse(WORLD.cx - camX, WORLD.cy - camY, 250, 155, 0, 0, 7); ctx.fill();
    ctx.font = '900 34px system-ui'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff';
    ctx.fillText('PAWVERSE', WORLD.cx - camX, WORLD.cy - camY - 8);
    ctx.font = '700 15px system-ui'; ctx.fillText('Snake 3D Metaverse - one world, every game', WORLD.cx - camX, WORLD.cy - camY + 20);
    trees.forEach(tr => {
      const x = tr.x - camX, y = tr.y - camY; if (x < -60 || y < -80 || x > VW + 60 || y > VH + 60) return;
      ctx.fillStyle = '#5b3a1e'; ctx.fillRect(x - 4, y, 8, 26 * tr.s);
      ctx.fillStyle = '#1d4d27'; ctx.beginPath(); ctx.arc(x, y - 18 * tr.s, 30 * tr.s, 0, 7); ctx.fill();
      ctx.fillStyle = '#276b35'; ctx.beginPath(); ctx.arc(x - 12 * tr.s, y - 30 * tr.s, 20 * tr.s, 0, 7); ctx.fill();
    });
    bones.forEach(b => {
      if (b.got) return; const x = b.x - camX, y = b.y - camY + Math.sin(t * 4 + b.x) * 4;
      ctx.save(); ctx.translate(x, y); ctx.rotate(0.7); ctx.fillStyle = '#fff';
      ctx.fillRect(-15, -4, 30, 8); [[-15, -7], [-15, 7], [15, -7], [15, 7]].forEach(q => { ctx.beginPath(); ctx.arc(q[0], q[1], 6, 0, 7); ctx.fill(); });
      ctx.restore();
    });
    PORTALS.forEach(p => portalDraw(p, camX, camY));
    deer.forEach((dr, i) => {
      dr.a += 0.004; dr.x += Math.cos(dr.a + i) * 0.7; dr.y += Math.sin(dr.a * 1.3 + i) * 0.5;
      deerDraw(dr.x - camX, dr.y - camY, 0.9);
    });
    npcs.forEach(n => {
      n.a += 0.0035; n.x = WORLD.cx + Math.cos(n.a) * 260; n.y = WORLD.cy + Math.sin(n.a) * 170;
      n.sayT -= 1 / 60; if (n.sayT < 0) { n.sayT = 5; n.sayI = (n.sayI + 1) % n.say.length; }
      dog(n.x - camX, n.y - camY, 1, n.color, n.name, n.say[n.sayI]);
    });
    // snake companion: follows the trail, grows with bones
    const seg = Math.min(28, 8 + save.bones);
    for (let i = seg - 1; i >= 0; i--) {
      const s = trail[Math.min(trail.length - 1, i * 3)]; if (!s) break;
      ctx.fillStyle = i === 0 ? '#4ade80' : '#22c55e';
      ctx.beginPath(); ctx.arc(s.x - camX, s.y - camY, 13 - i * 0.3, 0, 7); ctx.fill();
      if (i === 0) { ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(s.x - camX + 5, s.y - camY - 4, 2.4, 0, 7); ctx.fill(); }
    }
    if (player.bubbleT > 0) player.bubbleT -= 1 / 60;
    if (player.emoteT > 0) player.emoteT -= 1 / 60;
    dog(player.x - camX, player.y - camY, 1.25, save.skin, save.name, player.bubbleT > 0 ? player.bubble : '');
    if (player.emoteT > 0) { ctx.font = '34px system-ui'; ctx.fillStyle = '#fda4af'; ctx.fillText(player.emote, player.x - camX + 34, player.y - camY - 52 - (1.6 - player.emoteT) * 22); }
    ctx.restore();
    // minimap
    const mw = W < 640 ? 116 : 176, mh = W < 640 ? 82 : 122, mx0 = W - mw - 12, my0 = 12;
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.beginPath(); ctx.roundRect(mx0, my0, mw, mh, 12); ctx.fill();
    PORTALS.forEach(p => { ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(mx0 + p.x / WORLD.w * mw, my0 + p.y / WORLD.h * mh, 4, 0, 7); ctx.fill(); });
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(mx0 + player.x / WORLD.w * mw, my0 + player.y / WORLD.h * mh, 4.5, 0, 7); ctx.fill();
    // HUD + portal panel
    const lv = 1 + Math.floor((save.xp || 0) / 200);
    hud.textContent = `XP ${save.xp || 0} · LV ${lv} · ${save.bones} ${I18N[lang].bones} · ${save.visited.length}/${PORTALS.length} ${I18N[lang].visited} · ${I18N[lang].quest}`;
    if (near) {
      panel.hidden = false;
      panel.innerHTML = `<b>${I18N[lang].near} ${near.name}</b><span>${near.desc[lang]}</span><button onclick="pawverseEnter()">${I18N[lang].enter}</button>`;
    } else panel.hidden = true;
  }
  setLang(lang); resize(); frame();
}
