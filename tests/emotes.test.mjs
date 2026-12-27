import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
const h=fs.readFileSync(new URL('../modes/lobby.html',import.meta.url),'utf8');
test('emote wheel dances party models',()=>{
 for(const k of ['emotewheel','EMOTES','playEmote','toggleEmotes','dance-pawwave','dance-spin','dance-bounce','dance-wiggle','dance-bow','dance-aura','EMOTE [B]'])assert.ok(h.includes(k),k);
});
