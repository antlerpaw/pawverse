import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';import vm from 'node:vm';
const src=fs.readFileSync(new URL('../modes/social.js',import.meta.url),'utf8');
const ctx={};vm.createContext(ctx);vm.runInContext(src,ctx);
const P=ctx.PawSocial;
const h=fs.readFileSync(new URL('../modes/lobby.html',import.meta.url),'utf8');

test('solo podium = only the player (Jan bug: 4 visible in solo)',()=>{
 const s=P.seed();
 assert.equal(P.slots(s,'Solo',true).length,1);
 assert.equal(P.slots(s,'Solo',true)[0].name,'guest');
 assert.equal(P.slots(s,'1v1',true).length,1);
 s.party=['ala','bob'];
 assert.equal(P.slots(s,'Solo',true).length,1,'party hidden in solo');
});

test('squad fill: party + fill friends, no-fill: empty invite slots',()=>{
 const s=P.seed();s.friends=['ala','bob']; // account friends
 let rows=P.slots(s,'Squad',true);
 assert.equal(rows.length,4);
 assert.equal(rows.filter(r=>r.fill).length,2);
 assert.equal(rows.filter(r=>r.empty).length,1);
 rows=P.slots(s,'Squad',false);
 assert.equal(rows.filter(r=>r.empty).length,3);
 assert.equal(rows.filter(r=>r.fill).length,0);
 P.invite(s,'ala','Squad');P.acceptInvite(s,'ala');
 rows=P.slots(s,'Squad',false);
 assert.ok(rows.some(r=>r.id==='ala'&&!r.fill));
 assert.equal(rows.filter(r=>r.empty).length,2);
 assert.equal(P.slots(s,'2v2',false).length,2);
 assert.equal(P.slots(s,'3v3',false).length,3);
 assert.equal(P.slots(s,'Platoon',false).length,4);
});

test('friend system: add, accept, decline, remove',()=>{
 const s=P.seed();s.requestsIn=['cyla'];
 assert.ok(s.requestsIn.includes('cyla'));
 P.acceptRequest(s,'cyla');assert.ok(s.friends.includes('cyla'));
 const id=P.addFriend(s,'nat');assert.equal(id,'nat');
 assert.ok(s.requestsOut.includes('nat'));
 P.acceptRequest(s,'nat');assert.ok(s.friends.includes('nat'));
 assert.equal(P.addFriend(s,'nat'),null,'no dup');
 assert.equal(P.addFriend(s,'guest'),null,'not self');
 P.declineRequest(s,'dora');
 P.removeFriend(s,'cyla');assert.ok(!s.friends.includes('cyla'));
});

test('party: invite cap, join leader, kick, leave, ready',()=>{
 const s=P.seed();s.friends=['ala','bob'];s.requestsIn=['cyla'];P.acceptRequest(s,'cyla');
 assert.equal(P.invite(s,'dora','Squad'),'not-friend');
 assert.equal(P.invite(s,'ala','Squad'),'pending');
 assert.equal(P.invite(s,'ala','Squad'),'already');
 P.acceptInvite(s,'ala');assert.deepEqual([...s.party],['ala']);
 P.invite(s,'bob','Squad');P.acceptInvite(s,'bob');
 P.invite(s,'cyla','Squad');P.acceptInvite(s,'cyla');
 assert.equal(s.party.length,3);
 P.kick(s,'cyla');assert.ok(!s.party.includes('cyla'));
 assert.equal(P.joinParty(s,'bob'),true);
 assert.equal(s.leader,'bob');assert.deepEqual([...s.party],['bob']);
 P.leaveParty(s);assert.equal(s.leader,'guest');assert.equal(s.party.length,0);
 assert.equal(P.toggleReady(s),false);assert.equal(P.toggleReady(s),true);
 P.removeFriend(s,'ala');
});

test('lobby wires friends panel, rail, invite slots, members param',()=>{
 for(const k of ['social.js','PawSocial.slots','friendsbtn','friendsPanel','INVITE',
  'inviteParty','joinParty','removeFriend','acceptReq','addFriendForm','LEAVE PARTY',
  'READY UP','FRIEND REQUESTS','members=','ensureSquad'])assert.ok(h.includes(k),k);
 assert.ok(!h.includes("['ala','deer',st,'']"),'old always-4 podium gone');
});
