import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
const h=fs.readFileSync(new URL('../modes/lobby.html',import.meta.url),'utf8');
test('fandom lobby: search discover categories chat homebar',()=>{
 for(const s of ['discq','discFilter','For You','By Pawverse','Districts','chatform','homebar','data-cat','Search modes'])assert.ok(h.includes(s),s);
});
test('season quests compete career locker slots panels',()=>{
 for(const s of ['season-hero','PAWVERSE','claimQuest','LOADOUT SLOTS','equipCos','CHAMPION','Career'.toUpperCase(),'Wins','questClaimed'])assert.ok(h.includes(s),s);
});
test('per-mode background + news icon',()=>{
 assert.ok(h.includes('body[data-mode=snake]'));assert.ok(h.includes('document.body.dataset.mode=modeId'));
});
test('fortnite top tabs all present in order + coins/profile pinned',()=>{
 const tabs=['PLAY','SEASON','SHOP','LOCKER','PASSES','CREW','QUESTS','COMPETE','CAREER'];
 let at=-1;for(const t of tabs){const i=h.indexOf('>'+t+'</button>');assert.ok(i>at,t+' order');at=i}
 for(const s of ['data-tab="crew"','PAW CREW','claimCrew','id="coins"','id="profilebtn"','no real money'])assert.ok(h.toLowerCase().includes(s.toLowerCase()),s);
});
