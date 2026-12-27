import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
const lobby=fs.readFileSync('modes/lobby.html','utf8'),doc=fs.readFileSync('docs/FORTNITE-FANDOM.md','utf8');
test('fandom gaps in lobby',()=>{for(const s of ['data-tab="library"','data-tab="browse"','MY LIBRARY','PAW-BR','shopFilter','refundLast','claimAllPass','pinQuest','NEWS='])assert.ok(lobby.includes(s),s)});
test('fandom notes doc',()=>{for(const s of ['Lobby','Discover','Battle Pass','Item Shop','Quests','Materials','Luki'])assert.ok(doc.includes(s),s)});
