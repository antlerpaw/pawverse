import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';import vm from 'node:vm';
const src=fs.readFileSync(new URL('../modes/social.js',import.meta.url),'utf8');
const ctx={};vm.createContext(ctx);vm.runInContext(src,ctx);
const P=ctx.PawSocial;
const h=fs.readFileSync(new URL('../modes/lobby.html',import.meta.url),'utf8');

test('solo podium = only the player (Jan bug: 4 visible in solo)',()=>{
 const s=P.seed();
 assert.equal(P.slots(s,'Solo',true).length,1);
 assert.equal(P.slots(s,'Solo',true)[0].name,'cwel');
 assert.equal(P.slots(s,'1v1',true).length,1);
 s.party=['debil','osaka'];
 assert.equal(P.slots(s,'Solo',true).length,1,'party hidden in solo');
});

test('squad fill: party + fill friends, no-fill: empty invite slots',()=>{
 const s=P.seed(); // friends debil, osaka
 let rows=P.slots(s,'Squad',true);
 assert.equal(rows.length,4);
 assert.equal(rows.filter(r=>r.fill).length,2);
 assert.equal(rows.filter(r=>r.empty).length,1);
 rows=P.slots(s,'Squad',false);
 assert.equal(rows.filter(r=>r.empty).length,3);
 assert.equal(rows.filter(r=>r.fill).length,0);
 P.invite(s,'debil','Squad');P.acceptInvite(s,'debil');
 rows=P.slots(s,'Squad',false);
 assert.ok(rows.some(r=>r.id==='debil'&&!r.fill));
 assert.equal(rows.filter(r=>r.empty).length,2);
 assert.equal(P.slots(s,'2v2',false).length,2);
 assert.equal(P.slots(s,'3v3',false).length,3);
 assert.equal(P.slots(s,'Platoon',false).length,4);
});

test('friend system: add, accept, decline, remove',()=>{
 const s=P.seed();
 assert.ok(s.requestsIn.includes('pedal'));
 P.acceptRequest(s,'pedal');assert.ok(s.friends.includes('pedal'));
 const id=P.addFriend(s,'nat');assert.equal(id,'nat');
 assert.ok(s.requestsOut.includes('nat'));
 P.acceptRequest(s,'nat');assert.ok(s.friends.includes('nat'));
 assert.equal(P.addFriend(s,'nat'),null,'no dup');
 assert.equal(P.addFriend(s,'cwel'),null,'not self');
 P.declineRequest(s,'pengwius');
 P.removeFriend(s,'pedal');assert.ok(!s.friends.includes('pedal'));
});

test('party: invite cap, join leader, kick, leave, ready',()=>{
 const s=P.seed();P.acceptRequest(s,'pedal');
 assert.equal(P.invite(s,'pengwius','Squad'),'not-friend');
 assert.equal(P.invite(s,'debil','Squad'),'pending');
 assert.equal(P.invite(s,'debil','Squad'),'already');
 P.acceptInvite(s,'debil');assert.deepEqual([...s.party],['debil']);
 P.invite(s,'osaka','Squad');P.acceptInvite(s,'osaka');
 P.invite(s,'pedal','Squad');P.acceptInvite(s,'pedal');
 assert.equal(s.party.length,3);
 P.kick(s,'pedal');assert.ok(!s.party.includes('pedal'));
 assert.equal(P.joinParty(s,'osaka'),true);
 assert.equal(s.leader,'osaka');assert.deepEqual([...s.party],['osaka']);
 P.leaveParty(s);assert.equal(s.leader,'cwel');assert.equal(s.party.length,0);
 assert.equal(P.toggleReady(s),false);assert.equal(P.toggleReady(s),true);
 P.removeFriend(s,'debil');
});

test('lobby wires friends panel, rail, invite slots, members param',()=>{
 for(const k of ['social.js','PawSocial.slots','friendsbtn','friendsPanel','INVITE',
  'inviteParty','joinParty','removeFriend','acceptReq','addFriendForm','LEAVE PARTY',
  'READY UP','FRIEND REQUESTS','members=','ensureSquad'])assert.ok(h.includes(k),k);
 assert.ok(!h.includes("['debil','deer',st,'']"),'old always-4 podium gone');
});
