import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
const h=fs.readFileSync(new URL('../modes/lobby.html',import.meta.url),'utf8');
test('zerg discover recent favorites',()=>{for(const s of ['RECENTLY PLAYED','FAVORITES','toggleFav','S.recent'])assert.ok(h.includes(s),s)});
test('zerg shop bundle wishlist creator',()=>{for(const s of ['Paw Starter Bundle','buyBundle','toggleWish','Creator code'])assert.ok(h.includes(s),s)});
test('zerg locker search random presets',()=>{for(const s of ['lockerFilter','randomLoadout','PRESET','Search cosmetics'])assert.ok(h.includes(s),s)});
test('zerg passes inline six claim premium',()=>{for(const s of ['PawShop','claimPass','buyPass','passTab','UNLOCK PREMIUM','TIER '])assert.ok(h.includes(s),s)});
test('zerg quests compete career',()=>{for(const s of ['Each reward can be claimed once.','RANKED PAW','joinEvent','ACHIEVEMENTS','RECENT MATCHES','PAWVERSE PROFILE'])assert.ok(h.includes(s),s)});
