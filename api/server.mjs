// Pawverse API: konta, znajomi, party, creative, emotki, POI. Node stdlib, bez zaleznosci.
// Uruchom: PAWVERSE_DB=/var/lib/pawverse/db.json PORT=8787 node api/server.mjs
import http from 'node:http';import fs from 'node:fs';import crypto from 'node:crypto';
const DB=process.env.PAWVERSE_DB||new URL('./db.json',import.meta.url).pathname;
let db={users:{},sessions:{},creative:[]};try{db=JSON.parse(fs.readFileSync(DB,'utf8'))}catch{}
const save=()=>fs.writeFileSync(DB,JSON.stringify(db));
const hash=(p,s)=>crypto.pbkdf2Sync(p,s,120000,32,'sha256').toString('hex');
const tok=()=>crypto.randomBytes(24).toString('hex');
export const POI=['Kopalnia Soli','Paw Plaza','Jeleni Las','Kosciany Port','Rozowa Latarnia','Zamek Cwela','Farma Marchewek','Stacja Paw','Wulkan Puppy','Lodowa Zatoka','Pustynia Kota','Bagna Debila','Wieza Osaki','Biblioteka Pedala','Tory Rocket','Stadion Tanks','Jaskinia Krysztalow','Wyspa Emotek'].map((name,i)=>({id:'poi-'+i,name,x:Math.round(Math.cos(i)*60),z:Math.round(Math.sin(i)*60),loot:1+i%5}));
export const EMOTES=['tail-wag','bone-wave','howl','aura','dj','spin','dodge','kiss'];
function user(req){const t=(req.headers.authorization||'').replace('Bearer ','');const n=db.sessions[crypto.createHash('sha256').update(t).digest('hex')];return n?db.users[n]:null}
export function handle(req,res){res.setHeader('Access-Control-Allow-Origin','*');res.setHeader('Access-Control-Allow-Headers','content-type,authorization');res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS');if(req.method==='OPTIONS'){res.end();return}
 const send=(c,o)=>{res.writeHead(c,{'content-type':'application/json'});res.end(JSON.stringify(o))};
 let b='';req.on('data',d=>b+=d);req.on('end',()=>{let j={};try{j=JSON.parse(b||'{}')}catch{}
  const u=new URL(req.url,'http://x'),p=u.pathname;
  if(p==='/health')return send(200,{ok:true,users:Object.keys(db.users).length,poi:POI.length});
  if(p==='/api/poi')return send(200,{poi:POI});
  if(p==='/api/emotes')return send(200,{emotes:EMOTES});
  if(p==='/api/creative'&&req.method==='GET')return send(200,{islands:db.creative});
  if(p==='/api/register'&&req.method==='POST'){const n=String(j.name||'').trim();if(!/^[a-zA-Z0-9_]{3,24}$/.test(n)||String(j.password||'').length<6)return send(400,{error:'name 3-24, password 6+'});if(db.users[n])return send(409,{error:'exists'});const s=crypto.randomBytes(16).toString('hex');db.users[n]={name:n,salt:s,hash:hash(j.password,s),friends:[],requests:[],party:null,save:{}};save();return send(201,{name:n})}
  if(p==='/api/login'&&req.method==='POST'){const usr=db.users[j.name];if(!usr||usr.hash!==hash(String(j.password||''),usr.salt))return send(401,{error:'bad login'});const t=tok();db.sessions[crypto.createHash('sha256').update(t).digest('hex')]=usr.name;save();return send(200,{token:t,name:usr.name})}
  const me=user(req);if(!me)return send(401,{error:'login'});
  if(p==='/api/me')return send(200,{name:me.name,friends:me.friends,requests:me.requests,party:me.party,save:me.save});
  if(p==='/api/friends/request'){const o=db.users[j.name];if(!o)return send(404,{error:'no user'});if(!o.requests.includes(me.name))o.requests.push(me.name);save();return send(200,{ok:true})}
  if(p==='/api/friends/accept'){me.requests=me.requests.filter(x=>x!==j.name);const o=db.users[j.name];if(o){if(!me.friends.includes(j.name))me.friends.push(j.name);if(!o.friends.includes(me.name))o.friends.push(me.name)}save();return send(200,{friends:me.friends})}
  if(p==='/api/party'){me.party={mode:j.mode||'br',size:[1,2,3,4].includes(j.size)?j.size:1,fill:!!j.fill,members:[me.name]};save();return send(200,{party:me.party})}
  if(p==='/api/creative'&&req.method==='POST'){const isl={id:tok().slice(0,8),author:me.name,title:String(j.title||'Wyspa').slice(0,60),code:String(j.code||'').slice(0,20000)};db.creative.unshift(isl);save();return send(201,isl)}
  if(p==='/api/save'){me.save=j.save||{};save();return send(200,{ok:true})}
  send(404,{error:'not found'})})}
if(import.meta.url===`file://${process.argv[1]}`)http.createServer(handle).listen(process.env.PORT||8787,()=>console.log('Pawverse API',process.env.PORT||8787));
