import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';import vm from 'node:vm';
const mem={};const ls={getItem:k=>mem[k]||null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]};
const ctx={crypto,TextEncoder,localStorage:ls,console};ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL('../modes/accounts.js',import.meta.url),'utf8'),ctx);
vm.runInContext(fs.readFileSync(new URL('../modes/social.js',import.meta.url),'utf8'),ctx);
const A=ctx.PawAccounts,P=ctx.PawSocial;
const lobby=fs.readFileSync(new URL('../modes/lobby.html',import.meta.url),'utf8');
const social=fs.readFileSync(new URL('../modes/social.js',import.meta.url),'utf8');

test('register/login: PBKDF2 hash only, wrong password rejected',async()=>{
 const p=await A.register('Janek','secret123');
 assert.equal(p.name,'janek');
 const db=A._load();assert.ok(db.users.janek.hash&&db.users.janek.salt);
 assert.ok(!JSON.stringify(db).includes('secret123'),'no plaintext');
 await assert.rejects(()=>A.register('janek','secret123'),/taken/);
 await assert.rejects(()=>A.login('janek','wrongpass'),/wrong/);
 assert.equal((await A.current()).name,'janek');
 A.logout();assert.equal(await A.current(),null);
 assert.equal((await A.login('janek','secret123')).name,'janek');
});
test('friends by username: account must exist, request+accept both ways',async()=>{
 await A.register('natka','secret123');
 assert.throws(()=>A.addFriend('janek','ghost99'),/no account/);
 assert.equal(A.addFriend('janek','natka'),'requested');
 assert.deepEqual(A.social('natka').requestsIn,['janek']);
 assert.equal(A.acceptFriend('natka','janek'),'friends');
 assert.ok(A.social('janek').friends.includes('natka'));
 A.removeFriend('janek','natka');
 assert.equal(A.social('janek').friends.length,0);
});
test('cloud save export/import roundtrip',async()=>{
 A.addFriend('janek','natka');A.acceptFriend('natka','janek');
 A.putSave('janek',{xp:500,coins:42});
 const code=A.exportCode('janek');
 A.putSave('janek',{xp:0});
 A.importCode('janek',code);
 assert.equal(A.getSave('janek').xp,500);
});
test('no hardcoded friends/people in social',()=>{
 assert.ok(!/debil|osaka|pedal|pengwius/.test(social));
 const s=P.seed();assert.equal(s.friends.length,0);assert.equal(s.requestsIn.length,0);
 assert.equal(P.suggestions(s).length,0);
 assert.equal(P.slots(s,'Solo',true)[0].name,'guest');
 P.syncAccounts(s,'janek',A.social('janek'),[A.profile('janek'),A.profile('natka')]);
 assert.equal(P.slots(s,'Solo',true)[0].name,'janek');
 assert.equal(P.slots(s,'Squad',true).filter(r=>r.fill).length,1);
});
test('lobby account UI wired',()=>{
 assert.match(lobby,/data-tab="account"/);assert.match(lobby,/accounts\.js/);
 assert.match(lobby,/PAW ACCOUNTS/);assert.match(lobby,/CLOUD SAVE/);
 assert.ok(!/debil.*4200|osaka.*3900/.test(lobby),'no hardcoded leaderboard');
});
test('account save: cosmetics/passes/songs on account, merge never loses claims',async()=>{
 // guest progress claimed before login
 const guest={xp:900,coins:120,owned:['pink','sky'],
  cosmetics:['music:Mofumofu Rave Song','br:Storm Trail'],loadout:{trail:'br:Storm Trail'},
  passes:{music:{premium:true,claimedFree:[1],claimedPremium:[2]}}};
 const merged=A.syncSave('janek',guest);
 assert.ok(merged.songs.includes('mofumofu-rave'),'song derived + stored');
 assert.equal(A.getSave('janek').cosmetics.length,2);
 // later local save is empty (new device / plain link): account wins back
 const restored=A.syncSave('janek',{xp:0,coins:300,cosmetics:[],passes:{}});
 assert.ok(restored.cosmetics.includes('music:Mofumofu Rave Song'));
 assert.ok(restored.songs.includes('mofumofu-rave'));
 assert.deepEqual(restored.passes.music.claimedPremium,[2]);
 assert.equal(restored.passes.music.premium,true);
 assert.equal(restored.xp,900);
 // lobby autosaves onto account, no link state
 assert.match(lobby,/loadAccountSave/);assert.match(lobby,/PawAccounts\.putSave\(ME\.name,S\)/);
 assert.match(lobby,/AUTO-SAVE ON/);assert.match(lobby,/beforeunload/);
});
test('api client defaults to VPS, lobby server auth wired',()=>{
 const client=fs.readFileSync(new URL('../modes/api-client.js',import.meta.url),'utf8');
 assert.match(client,/api\.antlerpaw\.dynv6\.net/);
 assert.match(client,/me\/shop\/buy/);assert.match(client,/me\/export/);
 assert.match(client,/baseRev/);assert.match(client,/backupLocal/);
 assert.match(lobby,/PawAPI\[kind\]\(n,pw\)/);
 assert.match(lobby,/syncToServer/);assert.match(lobby,/DELETE ACCOUNT/);
 assert.ok(!/VPS postponed|when the VPS is live/.test(lobby));
});
