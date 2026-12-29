import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';import vm from 'node:vm';
const src=fs.readFileSync(new URL('../modes/social.js',import.meta.url),'utf8');
const ctx={};vm.createContext(ctx);vm.runInContext(src,ctx);const P=ctx.PawSocial;
const h=fs.readFileSync(new URL('../modes/lobby.html',import.meta.url),'utf8');
test('Fortnite party sizes Solo Duos Trios Squads capacity+slots',()=>{
 assert.deepEqual(['Solo','Duos','Trios','Squads','Platoon','1v1','2v2','3v3','4v4'].map(x=>P.capacity(x)),[1,2,3,4,4,1,2,3,4]);
 const s=P.seed();s.friends=['ala','bob','cyla'];
 for(const [v,n] of [['Solo',1],['Duos',2],['Trios',3],['Squads',4]])
  assert.equal(P.slots(s,v,false).length,n,v);
 assert.equal(P.slots(s,'Duos',false).filter(r=>r.empty).length,1);
 assert.equal(P.slots(s,'Trios',true).filter(r=>r.fill).length,2);
});
test('invite cap per size',()=>{
 const s=P.seed();s.friends=['ala','bob'];
 assert.equal(P.invite(s,'ala','Duos'),'pending');P.acceptInvite(s,'ala');
 assert.equal(P.invite(s,'bob','Duos'),'full');
 assert.equal(P.invite(s,'bob','Trios'),'pending');
});
test('all lobby modes offer party sizes',()=>{
 assert.equal((h.match(/\['Solo','Duos','Trios','Squads'\]/g)||[]).length,13) // +pawlans +bakery +purble;
 assert.ok(h.includes("['Solo','Duos','Trios','Platoon']"));
 assert.ok(h.includes("['1v1','2v2','3v3','4v4']"));
 assert.ok(h.includes("duo:'duos'")); // ?party=duo alias
});
