import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
const js=fs.readFileSync(new URL('../modes/battle-royale-3d.js',import.meta.url),'utf8');
const html=fs.readFileSync(new URL('../modes/battle-royale.html',import.meta.url),'utf8');
test('BR loop: balloon drop, glide, land',()=>{for(const k of["phase:'bus'","phase='fall'","phase='ground'",'Paw balloon','drop()'])assert.ok(js.includes(k),k)});
test('BR weapons variety + rarity + reload',()=>{for(const k of['Karabin M4 Łapa','SMG Mruczek','Pompa Łapa','Snajperka Długa Łapa','Pistolet Łapa','Łuk Kostny','Legendary','reload()','swapWeapon'])assert.ok(js.includes(k),k)});
test('BR building wall ramp floor edit + ground height',()=>{for(const k of["'wall','ramp','floor'",'cycleBuild','editBuild','groundHeight','placeBuild'])assert.ok(js.includes(k),k)});
test('BR harvest, minimap, killfeed, victory, end screen',()=>{for(const k of['harvestables','drawMap','VICTORY ROYALE PAW','showEnd','eliminated'])assert.ok(js.includes(k),k);
  for(const id of['id="map"','id="weapon"','id="pick"','id="end"','id="menu"','id="menusheet"'])assert.ok(html.includes(id),id)});
test('BR bots build cover, heal, no fake far elims',()=>{assert.ok(js.includes("placeBuild(best.name"));assert.ok(js.includes('b.heal'));assert.ok(!js.includes('occasionally eliminate each other far away'))});

test('BR FN parity mats weak build lobby shop pass',()=>{
 for(const k of['MAT_CAP=500','BUILD_COST=10','hp:150','hp:400','hp:600','weak point','cycleMat','edit reset (free)','mat:\'metal\'','mat:\'brick\''])assert.ok(js.includes(k),k);
 for(const id of['id="mats"','id="weak"'])assert.ok(html.includes(id),id);
 const lobby=fs.readFileSync(new URL('../modes/lobby.html',import.meta.url),'utf8');
 for(const k of['ITEM SHOP','PASSES','LOCKER','QUESTS','no real money','Six mode passes'])assert.ok(lobby.includes(k),k);
 const spec=fs.readFileSync(new URL('../docs/FORTNITE-PARITY.md',import.meta.url),'utf8');
 for(const k of['Weak point','cap 500','80,000 XP','Gap list'])assert.ok(spec.includes(k),k);
});
test('lobby FN visual parity podium topbar mode ready friends',()=>{
 const h=fs.readFileSync(new URL('../modes/lobby.html',import.meta.url),'utf8');
 for(const k of['id="party"','id="friends"','id="news"','id="homebar"','READY!','CHANGE MODE','BATTLE ROYALE PAW','COMPETE','CAREER','Not Ready','pad'])assert.ok(h.includes(k),k);
});
test('BR roof/cone 3x3 edit repair supply drop',()=>{
 for(const k of["'wall','ramp','floor','roof'",'ConeGeometry','tiles=Array(9)','edit 3x3','applyEdit','repairBuild','repairCost','damage share','spawnSupplyDrop','SUPPLY DROP','supplyDrops','legendary + mats'])assert.ok(js.includes(k),k);
 for(const id of['id="edit3x3"','id="editGrid"','id="edit"','id="repair"','EDIT 3x3'])assert.ok(html.includes(id),id);
});
test('lobby item shop featured daily timer 3D skin preview',()=>{
 const h=fs.readFileSync(new URL('../modes/lobby.html',import.meta.url),'utf8');
 for(const k of['FEATURED','DAILY','skin3d-wrap','__skin3d','Floppy dog ears','selectSkin','new items in','RARE OUTFIT'])assert.ok(h.includes(k),k);
 const shop=fs.readFileSync(new URL('../shop.js',import.meta.url),'utf8');
 for(const k of['FEATURED','DAILY','preserve-3d'])assert.ok(shop.includes(k),k);
});

test('BR grid-snap support turbo cosmetics',()=>{
 for(const k of['GRID=5.2','snapGrid','buildKey','hasSupport','collapseUnsupported','unsupported build collapsed','turbo-build','turboPick','Cosmetics in-scene','trailLine','dedupe same cell'])assert.ok(js.includes(k),k);
});
test('BR huge island handmade POIs salt mine minimap names loot',()=>{
 for(const k of['ISLAND_R=210','Kopalnia Soli','Łapkowe Miasto','Port Kontenerów','Zamek Kintsugi','Lodowa Grota','Świątynia Kości','nearestPOI','entered ','KOPALNIA SOLI','brine','tunnel mouth','headframe','salt cart','crystal(','sign(','POIS,nearestPOI'])assert.ok(js.includes(k),k);
 assert.ok((js.match(/poi\('/g)||[]).length>=14,'>=14 POIs');
 assert.ok(js.includes('for(const P of POIS)for(let i=0;i<P.chests;i++)'),'POI chests');
 assert.ok(html.includes('width="360"'),'big minimap');
});
test('BR Fortnite Mobile landscape HUD',()=>{
 for(const id of['id="rotate"','Obróć telefon','id="crouch"','id="reload"','id="slots"','id="pieces"','data-piece="roof"','orientation:portrait'])assert.ok(html.includes(id),id);
 for(const k of['toggleCrouch','sprintLock','renderSlots','setPiece','lockLandscape',"screen.orientation.lock('landscape')",'crouching?2.8'])assert.ok(js.includes(k),k);
});
test('BR irregular island coastline biomes rivers not circle',()=>{
 for(const k of['COAST=[','coastR','onLand','COAST_PTS','coastMesh','BIOMES','Śnieg','Pustynia','Ciemny Las','RIVERS','plank bridges','__pawCoast','coastPath'])assert.ok(js.includes(k),k);
 assert.ok(!js.includes('CircleGeometry(ISLAND_R'),'no circle island');
 const m=js.match(/COAST=\[([\d,]+)\]/);const r=m[1].split(',').map(Number);
 assert.ok(r.length>=20&&Math.max(...r)-Math.min(...r)>=40,'coast varies bays/peninsulas');
});
test('BR large POI variants + chapters research doc',()=>{
 for(const k of['towerBlock','clockTower','shopUnit','street(','garage(','Krzywe Wieże','football pitch','warehouses with big doors','pier from shore','Retail Row shop row','poi-lapkowe','poi-rynek'])assert.ok(js.includes(k),k);
 const doc=fs.readFileSync(new URL('../docs/FORTNITE-POI-CHAPTERS.md',import.meta.url),'utf8');
 for(const k of['Athena','Apollo','Artemis','Asteria','Helios','Oninoshima','Pleasant Park','Tilted Towers','Salty Springs','Reload','Blitz','irregular','Łapkowe Przedmieście','Krzywe Wieże'])assert.ok(doc.includes(k),k);
});

test('bug report button and GitHub issue form visible in BR',()=>{for(const x of ['id="bugbtn"','Zgłoś błąd','id="bugdlg"','github.com/antlerpaw/pawverse/issues/new','labels=bug','Kopiuj raport','bugwhat','bugsteps'])assert.ok(html.includes(x),x)});

test('BR POIs are Fortnite-size districts: streets, enterable buildings, interiors, loot',()=>{
 for(const k of['function bigBuilding','function district','function districtStreet','interiorLootSpots','platforms.push','door faces POI centre','stairs up the east wall','upper slab, stairwell open','roof: pitched slabs','CITY_POIS','content x1.6','radius x1.75','chests:chests+5','interiors + roofs first','do not snap up through floors','districtBuildings'])assert.ok(js.includes(k),k);
 assert.ok(js.includes('bigBuilding(bx,bz,ry,wall,roof'),'district buildings placed per POI');
 assert.ok(js.includes('Math.abs(player.pos.y-l.pos.y)<3.2'),'loot pickup respects floor height');
});
test('BR terrain rivers lakes mountains swim zipline',()=>{
 for(const k of['MOUNTAINS','RIVERS','LAKES','terrainHeight','inWater','riverDist','Góra Korone','Szczyt Jelenia','Jezioro Łapek','BRIDGES','Waterfall','ZIPLINES','useZipline','nearZipline','swimming','PŁYWASZ','dolphin','splash',"_terrainDemo==='terrain'",'weapontypes1'])assert.ok(js.includes(k)||html.includes(k),k);
 assert.ok(html.includes('id="zip"'),'ZIP button');
 assert.ok((js.match(/name:'Zipline/g)||[]).length>=3,'3 ziplines');
 assert.ok(js.includes('h=terrainHeight(pos.x,pos.z)'),'ground height uses terrain');
});
test('detailed minimap + full map like Fortnite',()=>{
 const js=fs.readFileSync(new URL('../modes/battle-royale-3d.js',import.meta.url),'utf8');
 for(const k of['POI_ICON','MAP_ROADS','ABCDEFGH','next circle','building blocks','bus route','view cone','50m','Kopalnia Soli'])assert.ok(js.includes(k),k);
});
test('BR Solne Zrodla suburb district salt pools',()=>{
 for(const k of['Solne Źródła','salt spring','poi-solne','SOLNE ŹRÓDŁA'])assert.ok(js.includes(k),k);
 assert.ok((js.match(/poi\('/g)||[]).length>=19,'>=19 POIs');
});

test('BR mechanics: storm phases offset dps, rarity, zero build, DBNO reboot, vehicles',()=>{
 for(const k of['STORM_PHASES','stormNextC','stormDps','next circle offset','Mythic','Uncommon','ZERO_BUILD','overshield','PARTY','teammate','downTeammate','reviveBot','rebootCard','rebootVans','REBOOT CARD','spawnVehicles','toggleVehicle','fuel','BR MECHANICS','DBNO'])assert.ok(js.includes(k),k);
 const doc=fs.readFileSync(new URL('../docs/FORTNITE-BR-MECHANICS.md',import.meta.url),'utf8');
 for(const k of['Storm','Zero Build','DBNO','reboot','Mythic','Vehicles','supply'])assert.ok(doc.includes(k),k);
});
test('BR breakable world: wood brick metal from buildings furniture props',()=>{
 for(const k of['registerBreakable','BREAKABLE_MATS','damageBreakable','breakObject','spawnDebris',
  "mat:'brick',hp:1600","label:'budynek'","label:'dom'","label:'wieżowiec'","label:'sklep'","label:'garaż'",
  'stół','kanapa','łóżko',"label:'skrzynia'","label:'beczka'","label:'gruz'",
  "label:'płot'","label:'lampa'","label:'drzewo'","label:'auto'",'crateProp','barrelProp','rubbleProp',
  'Breakable scatter','demo=breakable','NISZCZALNE','no mats from guns','c.gone','pf.gone',
  'small props win over the building'])assert.ok(js.includes(k),k);
 const doc=fs.readFileSync(new URL('../docs/fortnite-reference/HARVESTING.md',import.meta.url),'utf8');
 for(const k of['wood','brick','metal','weak point','500','furniture','registerBreakable'])assert.ok(doc.includes(k),k);
 const idx=fs.readFileSync(new URL('../docs/fortnite-reference/README.md',import.meta.url),'utf8');
 for(const k of['Check before you build','fortnite.fandom.com','HARVESTING.md','FORTNITE-POI-CHAPTERS.md'])assert.ok(idx.includes(k),k);
});
test('gamepad HUD icon buttons no emoji text labels',()=>{const html2=fs.readFileSync(new URL('../modes/battle-royale.html',import.meta.url),'utf8');for(const id of['aim','shoot','build','jump','crouch','reload'])assert.match(html2,new RegExp('id="'+id+'"><svg'));assert.ok(!html2.includes('<small>FIRE</small>'));assert.ok(!html2.includes('🧱<small>BUILD</small>'))});

test('BR HUD icons and numbers, no text wall',()=>{
 for(const x of ['👥20 ☠0','aria-label="Zgłoś błąd"','←🐾','#help{display:none}'])assert.ok(html.includes(x),x);
 assert.ok(html.includes('title="Zgłoś błąd">🐛</button>'),'bug button icon only');
 assert.ok(!html.includes('← Pawverse</a>'),'back link icon only');
 for(const x of ['👥${aliveCount()} ☠${eliminations}','❤${Math.ceil(player.hp)}','weaponStats(w)','🧭 N'])assert.ok(js.includes(x),x);
 for(const x of ['alive ·','TAP JUMP TO DROP','cap 500 · piece 10','FULL MAP','MINIMAP','PICK: '])assert.ok(!js.includes(x),'gone: '+x);
});
test('BR HUD layout Fortnite mobile: big fire, quickbar/build swap, minimap top-right',()=>{
 const html2=fs.readFileSync(new URL('../modes/battle-royale.html',import.meta.url),'utf8');
 for(const k of['#buttons,#row{display:contents}','body:not(.building) #pieces','body.building #slots','body.building #mats','body.zero #build','#shoot{right:14px;bottom:calc(88px','#build{right:12px;bottom:calc(10px','#joy{left:14px;bottom:calc(12px','#map{width:92px;height:92px}'])assert.ok(html2.includes(k),k);
 for(const k of['toggleBuildMode','building=false','placeCd','tryb budowania','buildmode'])assert.ok(js.includes(k),k);
});
test('BR fewer buttons: menu sheet, contextual reload/zip, no sprint/swap/mat/mode',()=>{
 for(const id of['id="sprint"','id="swap"','id="mat"','id="mode"'])assert.ok(!html.includes(id),'gone '+id);
 for(const k of['#menusheet.open','body.lowammo #buttons #reload','body.nearzip #row #zip','body.building #aim'])assert.ok(html.includes(k),k);
 for(const k of["classList.toggle('lowammo'","classList.toggle('nearzip'","me.onclick=()=>cycleMat()",'ml>.92'])assert.ok(js.includes(k),k);
});
test('BR quickbar pickaxe + 5 slots rarity ammo types chests interact',()=>{
 for(const k of['QUICKBAR_SLOTS=5','AMMO_TYPES','light','medium','heavy','shells','ammoType','Pistolet Łapa','Łuk Kostny','data-pick','kilof','linear-gradient(160deg','openChest','interact()','nearestLoot','spawnWeaponLoot','rarity beam','wymiana: ','stara na ziemię',"get('demo')==='weapons'",'przeładowanie'])assert.ok(js.includes(k),k);
 for(const id of['id="interact"','OTWÓRZ','quickbar: kilof i 5 slotów broni','weapontypes1'])assert.ok(html.includes(id),id);
 assert.ok(!js.includes('player.weapons.length<2'),'no 2-weapon cap');
 assert.ok(js.includes('chest/weapon-full/shield/med wait for the prompt'),'chest not walk-over');
});
test('Fortnite HUD PC + mobile: compass, squad, clean PC',()=>{
 const js2=fs.readFileSync(new URL('../modes/battle-royale-3d.js',import.meta.url),'utf8');
 const html2=fs.readFileSync(new URL('../modes/battle-royale.html',import.meta.url),'utf8');
 for(const k of['id="compass"','compassStrip','headingDeg','updateCompass','id="squad"','pointer:fine','pointer:coarse'])assert.ok(js2.includes(k)||html2.includes(k),k);
 assert.ok(html2.includes('#joy,#buttons button,#row button,#sprint,#weak,#paw-locker-badge{display:none!important}'),'PC hides touch pads');
});

test('BR simple Fortnite HUD: minimap HP mats quickbar center',()=>{
 for(const k of['id="compass"','compassStrip','#map{order:2','#bottom{left:10px','#mats{position:fixed;right:10px','#slots,#pieces{left:50%','#pick{display:none!important}','body:not(.building) #edit','weapontypes1'])assert.ok(html.includes(k),k);
});

test('BR loot pickup: prompt card, auto-collect ammo/mats, chest search spill, supply prompt',()=>{
 for(const k of['pickupTarget','tryPickup','collectItem','pickupCardData','renderPickupCard','pickupToast','AUTO_LOOT','fly to player','searching','tap-to-search','SKRZYNKA OTWARTA','TARCZA MAX','demo=loot','nearestSupply','openSupply','zamieni:'])assert.ok(js.includes(k),k);
 for(const id of['id="pickup"','id="pickupBtn"','id="pickupTitle"','id="pickups"','T / TAP PODNIEŚ','weapontypes1'])assert.ok(html.includes(id),id);
 const doc=fs.readFileSync(new URL('../docs/fortnite-reference/LOOT-PICKUP.md',import.meta.url),'utf8');
 for(const k of['auto-collect','interact prompt','search','swap','supply drop'])assert.ok(doc.includes(k),k);
});
test('BR weapon types distinct filled icons + stats',()=>{
 const icons=[...js.matchAll(/iconSvg:'([^']+)'/g)].map(m=>m[1]);
 assert.equal(icons.length,6);assert.equal(new Set(icons).size,6,'icons distinct');
 for(const k of['kind:\'M4\'','kind:\'SMG\'','kind:\'POMPA\'','kind:\'SNAJPERKA\'','kind:\'PISTOLET\'','kind:\'ŁUK\'','weaponSvg','weaponStats','dmg','zasięg','weaponSvg(t.weapon,46)'])assert.ok(js.includes(k),k);
 assert.ok(js.includes("ammoType:'shells'")&&js.includes("pellets:7"),'pompa shells pellets');
});
