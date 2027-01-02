// Pawverse API - konta, friends, party, creative, multiplayer, POI, emotki.
// Node stdlib only, zero dependencies. Deploy: any VPS, `node api/server.mjs`.
// Env: PORT (8787), HOST (0.0.0.0), DATA_DIR / PAWVERSE_DB,
// CORS_ORIGIN (comma allowlist; default antlerpaw.github.io + localhost)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
export const POI = ['Kopalnia Soli', 'Paw Plaza', 'Jeleni Las', 'Kosciany Port', 'Rozowa Latarnia', 'Zamek Cwela', 'Farma Marchewek', 'Stacja Paw', 'Wulkan Puppy', 'Lodowa Zatoka', 'Pustynia Kota', 'Bagna Debila', 'Wieza Osaki', 'Biblioteka Pedala', 'Tory Rocket', 'Stadion Tanks', 'Jaskinia Krysztalow', 'Wyspa Emotek']
  .map((name, i) => ({ id: 'poi-' + i, name, x: Math.round(Math.cos(i) * 60), z: Math.round(Math.sin(i) * 60), loot: 1 + i % 5 }));
export const EMOTES = ['tail-wag', 'bone-wave', 'howl', 'aura', 'dj', 'spin', 'dodge', 'kiss'];

export function createStore(file) {
  let db = { users: {}, parties: {}, creative: {}, rooms: {} };
  if (file && fs.existsSync(file)) { try { const raw = JSON.parse(fs.readFileSync(file, 'utf8')); db = { ...db, ...raw }; if (Array.isArray(db.creative)) db.creative = {}; } catch {} }
  let timer = null;
  const flush = () => { if (file) { fs.mkdirSync(path.dirname(file), { recursive: true }); const tmp = file + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(db)); fs.renameSync(tmp, file); } };
  const save = () => { if (!file) return; clearTimeout(timer); timer = setTimeout(flush, 30); };
  return { db, save, flush };
}
const NAME_RE = /^[a-z0-9][a-z0-9_-]{2,23}$/;
const sha = s => crypto.createHash('sha256').update(String(s)).digest('hex');
const pbkdf2 = (pw, salt, iter) => crypto.pbkdf2Sync(pw, Buffer.from(salt, 'hex'), iter, 32, 'sha256').toString('hex');
const eq = (a, b) => !!a && !!b && a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
const id = (n = 6) => crypto.randomBytes(n).toString('hex');
const now = () => new Date().toISOString();
const MAX_BODY_BYTES = 512_000;
const pub = u => u && ({ name: u.name, display: u.profile?.display || u.name, icon: u.profile?.icon || '🐾', level: u.profile?.level || 1, created: u.created, presence: Date.now() - (u.seen || 0) < 90000 ? 'online' : 'away' });
// Server shop catalog: prices live here, never trusted from the client.
// Cosmetic only, PawCoins earned in game, no real money (DAO rule).
export const SHOP = {
  'skin:sky': 200, 'skin:mint': 200, 'skin:violet': 400, 'skin:deer': 400,
  'skin:gold': 800, 'skin:kintsugi': 1200,
  'pass:br': 500, 'pass:music': 500, 'pass:brick': 500,
  'pass:snake': 500, 'pass:puppy': 500, 'pass:rocket': 500,
};
const PASS_IDS = ['br', 'music', 'brick', 'snake', 'puppy', 'rocket'];
const num = (v, max) => Number.isFinite(+v) ? Math.max(0, Math.min(max, Math.floor(+v))) : 0;
const strArr = (v, max, len = 80) => Array.isArray(v) ? [...new Set(v.filter(x => typeof x === 'string' && x.length <= len && !/[<>]/.test(x)))].slice(0, max) : [];
const tierArr = v => Array.isArray(v) ? [...new Set(v.filter(x => Number.isInteger(x) && x >= 1 && x <= 10))] : [];
// Allowlist-sanitize a client save blob: unknown keys dropped, numbers
// and arrays capped, so a hacked client cannot store junk or inflate
// balances (coins/owned/premium are overwritten server-side on sync).
export function sanitizeSave(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  // Bound serialization safely: in-process callers and future adapters can
  // supply cyclic objects, BigInts, or custom values even though HTTP JSON cannot.
  let encoded;
  try { encoded = JSON.stringify(raw); } catch { return null; }
  if (typeof encoded !== 'string' || Buffer.byteLength(encoded, 'utf8') > 65536) return null;
  const out = { xp: num(raw.xp, 1000000), coins: num(raw.coins, 1000000),
    bones: num(raw.bones, 100000), coinsEarned: num(raw.coinsEarned, 1000000),
    owned: strArr(raw.owned, 64, 32), cosmetics: strArr(raw.cosmetics, 256),
    songs: strArr(raw.songs, 64, 48), wishlist: strArr(raw.wishlist, 64, 48),
    favs: strArr(raw.favs, 128, 64), questClaimed: strArr(raw.questClaimed, 128, 48),
    events: Array.isArray(raw.events) ? raw.events.filter(x => Number.isInteger(x) && x >= 0 && x < 1000).slice(0, 128) : [],
    equipped: typeof raw.equipped === 'string' ? raw.equipped.slice(0, 32) : 'pink',
    skin: typeof raw.skin === 'string' && /^#[0-9a-f]{6}$/i.test(raw.skin) ? raw.skin : undefined,
    hair: typeof raw.hair === 'string' && /^#[0-9a-f]{6}$/i.test(raw.hair) ? raw.hair : undefined,
    accent: typeof raw.accent === 'string' && /^#[0-9a-f]{6}$/i.test(raw.accent) ? raw.accent : undefined,
    loadout: {}, modeXp: {}, passes: {}, stats: {},
    savedAt: typeof raw.savedAt === 'string' ? raw.savedAt.slice(0, 40) : undefined };
  if (raw.loadout && typeof raw.loadout === 'object')
    for (const [k, v] of Object.entries(raw.loadout).slice(0, 16))
      if (/^[a-z-]{2,16}$/.test(k) && typeof v === 'string' && v.length <= 80 && !/[<>]/.test(v)) out.loadout[k] = v;
  if (raw.modeXp && typeof raw.modeXp === 'object')
    for (const [k, v] of Object.entries(raw.modeXp).slice(0, 32))
      if (/^[a-z0-9-]{1,24}$/.test(k)) out.modeXp[k] = num(v, 1000000);
  if (raw.stats && typeof raw.stats === 'object')
    for (const [k, v] of Object.entries(raw.stats).slice(0, 32))
      if (/^[a-z0-9-]{1,24}$/.test(k) && Number.isFinite(+v)) out.stats[k] = num(v, 1000000);
  const passes = raw.passes && typeof raw.passes === 'object' && !Array.isArray(raw.passes) ? raw.passes : {};
  for (const pid of PASS_IDS) {
    const candidate = passes[pid];
    const st = candidate && typeof candidate === 'object' && !Array.isArray(candidate) ? candidate : {};
    out.passes[pid] = { premium: !!st.premium, autoClaim: !!st.autoClaim,
      claimedFree: tierArr(st.claimedFree), claimedPremium: tierArr(st.claimedPremium),
      claimedBonus: tierArr(st.claimedBonus) };
  }
  return out;
}

export function createServer(opts = {}) {
  const dataFile = opts.dataFile || process.env.PAWVERSE_DB || path.join(process.env.DATA_DIR || path.join(ROOT, '..', 'api-data'), 'pawverse.json');
  const store = opts.store || createStore(dataFile);
  const db = store.db;
  const userByName = name => Object.hasOwn(db.users, name) ? db.users[name] : undefined;
  const corsList = String(opts.cors || process.env.CORS_ORIGIN ||
    'https://antlerpaw.github.io,http://localhost:8000,http://127.0.0.1:8000,http://localhost:8787,http://127.0.0.1:8787')
    .split(',').map(x => x.trim()).filter(Boolean);
  const corsFor = req => {
    const o = req?.headers?.origin;
    if (corsList.includes('*')) return '*';
    return o && corsList.includes(o) ? o : corsList[0];
  };
  const sse = new Map(), hits = new Map();
  // Rate key: bearer token hash when present (tunnel shares one IP for
  // everyone), else first X-Forwarded-For hop, else socket address.
  const rateKey = req => {
    const t = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    if (t) return 'tok:' + sha(t).slice(0, 16);
    const xf = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    return 'ip:' + (xf || req.socket.remoteAddress || '?');
  };
  const rate = (key, max = 300) => { const t = Date.now(), a = (hits.get(key) || []).filter(x => t - x < 60000); a.push(t); hits.set(key, a); if (hits.size > 10000) hits.clear(); return a.length <= max; };
  function send(req, res, code, obj) {
    res.writeHead(code, { 'content-type': 'application/json', 'access-control-allow-origin': corsFor(req), 'vary': 'origin', 'access-control-allow-headers': 'content-type,authorization', 'access-control-allow-methods': 'GET,POST,PATCH,PUT,DELETE,OPTIONS', 'cache-control': 'no-store' });
    res.end(JSON.stringify(obj));
  }
  const err = (req, res, code, msg) => send(req, res, code, { error: msg });
  function sessionsOf(u) {
    u.sessions = (u.sessions || []).filter(x => x.exp > Date.now());
    if (u.sessionHash && u.sessionExp > Date.now() &&
        !u.sessions.some(x => eq(x.hash, u.sessionHash)))
      u.sessions.push({ hash: u.sessionHash, exp: u.sessionExp });
    delete u.sessionHash; delete u.sessionExp;
    return u.sessions;
  }
  function auth(req) {
    const t = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    if (!t) return null;
    const h = sha(t);
    for (const u of Object.values(db.users))
      if (sessionsOf(u).some(x => eq(x.hash, h))) { u._tokHash = h; return u; }
    return null;
  }
  function session(u) {
    const token = crypto.randomBytes(32).toString('hex');
    const list = sessionsOf(u);
    list.push({ hash: sha(token), exp: Date.now() + 30 * 864e5 });
    u.sessions = list.slice(-5); // max 5 devices, oldest kicked
    u.seen = Date.now(); store.save();
    return { token, user: pub(u), name: u.name };
  }
  function emit(roomId, event, data) {
    const set = sse.get(roomId); if (!set) return;
    for (const res of set) try { res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`); } catch {}
  }
  const partyPub = p => ({ id: p.id, leader: p.leader, mode: p.mode, size: p.size, fill: p.fill, members: p.members, invites: p.invites, ready: p.ready, created: p.created });
  const roomPub = r => ({ id: r.id, mode: r.mode, host: r.host, players: r.players, max: r.max, state: r.state, seq: r.seq, created: r.created });

  async function route(req, res, url, body) {
    let p = url.pathname.replace(/\/+$/, '') || '/';
    const m = req.method;
    // legacy aliases (first sketch)
    const legacy = { '/api/register': '/api/v1/auth/register', '/api/login': '/api/v1/auth/login', '/api/me': '/api/v1/me', '/api/save': '/api/v1/me/save' };
    if (legacy[p]) p = legacy[p];
    if (p === '/api/party' && m === 'POST') p = '/api/v1/party';
    if (p === '/api/creative') p = '/api/v1/creative';
    if (p.startsWith('/api/friends/')) p = '/api/v1' + p.slice(4);
    const seg = p.split('/').filter(Boolean);
    if (p === '/health') return send(req, res, 200, { ok: true, service: 'pawverse-api', users: Object.keys(db.users).length, parties: Object.keys(db.parties).length, rooms: Object.keys(db.rooms).length, creative: Object.keys(db.creative).length, poi: POI.length });
    if (p === '/api/poi') return send(req, res, 200, { poi: POI });
    if (p === '/api/emotes') return send(req, res, 200, { emotes: EMOTES });
    if (p === '/openapi.json') return send(req, res, 200, openapi());
    if (p === '/docs' || p === '/') { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'access-control-allow-origin': corsFor(req) }); return res.end(docsHtml()); }
    if (seg[0] !== 'api' || seg[1] !== 'v1') return err(req, res, 404, 'not found');
    const r = seg.slice(2), joined = r.join('/');

    if (m === 'POST' && (joined === 'auth/register' || joined === 'auth/login') &&
        !rate('auth:' + rateKey(req) + ':' + String(body.name || '').toLowerCase(), 30))
      return err(req, res, 429, 'too many auth attempts, wait a minute');
    if (m === 'POST' && joined === 'auth/register') {
      const name = String(body.name || '').trim().toLowerCase();
      if (!NAME_RE.test(name)) return err(req, res, 400, 'username: 3-24 chars a-z0-9_-');
      if (!body.password || String(body.password).length < 8) return err(req, res, 400, 'password: min 8 chars');
      if (userByName(name)) return err(req, res, 409, 'username taken');
      const salt = crypto.randomBytes(16).toString('hex'), iter = 120000;
      db.users[name] = { name, salt, iter, hash: pbkdf2(String(body.password), salt, iter), created: now(), profile: { display: String(body.display || name).slice(0, 24), icon: '🐾', level: 1 }, friends: [], requestsIn: [], requestsOut: [], save: null, saveRev: 0, records: [], wallet: { spent: 0, purchases: {} }, inventory: { owned: ['pink'], cosmetics: [], passesPremium: [] }, seen: Date.now() };
      return send(req, res, 201, session(db.users[name]));
    }
    if (m === 'POST' && joined === 'auth/login') {
      const u = userByName(String(body.name || '').trim().toLowerCase());
      if (!u || !eq(pbkdf2(String(body.password || ''), u.salt, u.iter), u.hash)) return err(req, res, 401, 'wrong username or password');
      return send(req, res, 200, session(u));
    }
    if (m === 'GET' && r[0] === 'players' && r[1]) {
      const u = userByName(decodeURIComponent(r[1]).toLowerCase());
      return u ? send(req, res, 200, pub(u)) : err(req, res, 404, 'no such account');
    }
    if (m === 'GET' && joined === 'creative') {
      return send(req, res, 200, { islands: Object.values(db.creative).sort((a, b) => b.plays - a.plays).slice(0, 100).map(c => ({ code: c.code, title: c.title, author: c.author, plays: c.plays, likes: c.likes.length, created: c.created })) });
    }
    if (m === 'GET' && r[0] === 'creative' && r[1]) {
      const c = db.creative[r[1]]; return c ? send(req, res, 200, { ...c, likes: c.likes.length }) : err(req, res, 404, 'no such island');
    }
    if (m === 'GET' && joined === 'rooms') return send(req, res, 200, { rooms: Object.values(db.rooms).map(roomPub) });

    const me = auth(req);
    if (!me) return err(req, res, 401, 'login required (Authorization: Bearer <token>)');
    me.seen = Date.now();
    me.friends = me.friends || []; me.requestsIn = me.requestsIn || []; me.requestsOut = me.requestsOut || [];

    if (m === 'POST' && joined === 'auth/logout') {
      me.sessions = sessionsOf(me).filter(x => !eq(x.hash, me._tokHash));
      store.save(); return send(req, res, 200, { ok: true, sessions: me.sessions.length });
    }
    if (m === 'POST' && joined === 'auth/logout-all') {
      me.sessions = []; store.save(); return send(req, res, 200, { ok: true, sessions: 0 });
    }
    if (m === 'GET' && joined === 'me') return send(req, res, 200, { ...pub(me), friends: me.friends, requestsIn: me.requestsIn, requestsOut: me.requestsOut, requests: me.requestsIn, save: me.save });
    if (m === 'PATCH' && joined === 'me/profile') {
      me.profile = me.profile || { display: me.name, icon: '🐾', level: 1 };
      if (body.display) me.profile.display = String(body.display).slice(0, 24);
      if (body.icon) me.profile.icon = String(body.icon).slice(0, 4);
      // level is server-derived from records, never client-set
      store.save(); return send(req, res, 200, pub(me));
    }
    // Records + progression: server is the truth for Paw Rhythm scores,
    // XP, coins and pass tiers. Client save blob stays cosmetic only.
    me.records = me.records || [];
    me.wallet = me.wallet || { spent: 0, purchases: {} };
    me.inventory = me.inventory || { owned: ['pink'], cosmetics: [], passesPremium: [] };
    if (!me.inventory.owned.includes('pink')) me.inventory.owned.push('pink');
    const recordXp = () => me.records.reduce((a, r) => a + r.xp, 0);
    // Balance: one-time migrated local coins (capped) or 300 welcome,
    // plus coins earned from server records, minus server purchases.
    const balance = () => Math.max(0,
      (me.migratedAt ? (me.wallet.migrationCredit || 0) : 300) +
      Math.floor(recordXp() / 10) - (me.wallet.spent || 0));
    const progression = () => {
      const rxp = recordXp();
      const xp = rxp + (me.wallet.migrationXp || 0);
      const best = {};
      for (const r of me.records) {
        const k = r.game + '/' + r.mode;
        if (!best[k] || r.score > best[k].score) best[k] = r;
      }
      if (me.profile) me.profile.level = 1 + Math.floor(xp / 1000);
      return { xp, recordXp: rxp, coins: balance(), spent: me.wallet.spent || 0,
        level: 1 + Math.floor(xp / 1000),
        passTier: Math.min(100, Math.floor(xp / 500)), records: me.records.length, best,
        inventory: me.inventory, saveRev: me.saveRev || 0, migrated: !!me.migratedAt };
    };
    if (m === 'GET' && joined === 'me/progression') return send(req, res, 200, progression());
    if (m === 'GET' && joined === 'me/records') {
      const rawLimit = url.searchParams.get('limit');
      const rawBefore = url.searchParams.get('before');
      if (rawLimit !== null && !/^\d+$/.test(rawLimit)) return err(req, res, 400, 'limit must be an integer from 1 to 100');
      const limit = rawLimit === null ? 100 : Number(rawLimit);
      if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100)
        return err(req, res, 400, 'limit must be an integer from 1 to 100');
      if (rawBefore !== null && !/^\d+$/.test(rawBefore)) return err(req, res, 400, 'before must be a non-negative record offset');
      const before = rawBefore === null ? me.records.length : Number(rawBefore);
      if (!Number.isSafeInteger(before) || before < 0) return err(req, res, 400, 'before must be a non-negative record offset');
      const end = Math.min(before, me.records.length);
      const start = Math.max(0, end - limit);
      const records = me.records.slice(start, end);
      return send(req, res, 200, { ...progression(), records, nextBefore: start > 0 ? start : null });
    }
    if (m === 'POST' && joined === 'me/records') {
      const game = String(body.game || '').toLowerCase(), mode = String(body.mode || '').toLowerCase();
      const score = body.score, acc = body.accuracy ?? null, combo = body.combo ?? 0;
      const cid = String(body.id || '');
      if (!/^[a-z0-9-]{2,32}$/.test(game) || !/^[a-z0-9-]{1,32}$/.test(mode))
        return err(req, res, 400, 'game/mode: a-z0-9-');
      if (!Number.isFinite(score) || score < 0 || score > (game === 'paw-rhythm' ? 1000000 : 100000000))
        return err(req, res, 400, 'score out of range');
      if (acc !== null && (!Number.isFinite(acc) || acc < 0 || acc > 100))
        return err(req, res, 400, 'accuracy 0-100');
      if (!Number.isInteger(combo) || combo < 0 || combo > 10000)
        return err(req, res, 400, 'combo out of range');
      if (cid && me.records.some(r => r.id === cid))
        return send(req, res, 200, { duplicate: true, ...progression() });
      const xp = Math.min(1000, Math.floor(score / 1000) + Math.floor((acc || 0) / 2) + Math.min(100, combo));
      me.records.push({ id: cid || id(8), game, mode, score, accuracy: acc, combo,
        mods: Array.isArray(body.mods) ? body.mods.slice(0, 16).map(x => String(x).slice(0, 8)) : [],
        xp, at: now() });
      if (me.records.length > 500) me.records = me.records.slice(-500);
      store.save();
      return send(req, res, 201, { xp, ...progression() });
    }
    if (m === 'GET' && joined === 'me/save')
      return send(req, res, 200, { save: me.save, rev: me.saveRev || 0,
        updatedAt: me.saveUpdatedAt || null, progression: progression() });
    if ((m === 'PUT' || m === 'POST') && joined === 'me/save') {
      const clean = sanitizeSave(body.save);
      if (!clean) return err(req, res, 400, 'save: object max 64KB with known fields');
      const currentRev = me.saveRev || 0;
      if (body.baseRev !== undefined && (!Number.isSafeInteger(body.baseRev) || body.baseRev < 0))
        return err(req, res, 400, 'baseRev must be a non-negative safe integer');
      if (body.baseRev !== undefined && body.baseRev !== currentRev)
        return send(req, res, 409, { error: 'save conflict, merge and retry',
          save: me.save, rev: currentRev, progression: progression() });
      if (!me.migratedAt) {
        // One-time local-to-server migration, capped (anti-cheat sanity):
        // local progress is preserved, then server becomes the truth
        // for coins, owned skins and premium passes.
        me.migratedAt = now();
        me.wallet.migrationCredit = Math.min(20000, clean.coins || 300);
        me.wallet.migrationXp = Math.min(100000, clean.xp);
        for (const id of clean.owned)
          if (/^[a-z0-9-]{2,24}$/.test(id) && !me.inventory.owned.includes(id))
            me.inventory.owned.push(id);
        for (const pid of PASS_IDS)
          if (clean.passes[pid].premium && !me.inventory.passesPremium.includes(pid))
            me.inventory.passesPremium.push(pid);
      }
      // Cosmetics union (pass claims happen client-side, capped strings);
      // owned/premium/coins always overwritten from server inventory.
      for (const c of clean.cosmetics)
        if (!me.inventory.cosmetics.includes(c)) me.inventory.cosmetics.push(c);
      me.inventory.cosmetics = me.inventory.cosmetics.slice(0, 256);
      clean.cosmetics = me.inventory.cosmetics;
      clean.owned = [...me.inventory.owned];
      for (const pid of PASS_IDS)
        clean.passes[pid].premium = me.inventory.passesPremium.includes(pid);
      clean.coins = balance();
      if (!clean.owned.includes(clean.equipped)) clean.equipped = 'pink';
      for (const [k, v] of Object.entries(clean.loadout))
        if (!clean.cosmetics.includes(v)) delete clean.loadout[k];
      me.save = clean; me.saveRev = (me.saveRev || 0) + 1;
      me.saveUpdatedAt = now(); store.save();
      return send(req, res, 200, { ok: true, rev: me.saveRev,
        updatedAt: me.saveUpdatedAt, save: me.save, progression: progression() });
    }
    // Server shop: catalog price, balance check, idempotent purchase.
    if (m === 'GET' && joined === 'shop')
      return send(req, res, 200, { items: SHOP, coins: balance(), inventory: me.inventory });
    if (m === 'POST' && joined === 'me/shop/buy') {
      const item = String(body.item || '');
      const key = String(body.id || '').slice(0, 64);
      if (!(item in SHOP)) return err(req, res, 400, 'unknown item');
      if (key && me.wallet.purchases[key])
        return send(req, res, 200, { duplicate: true, ...progression() });
      const [kind, idPart] = item.split(':');
      const ownedAlready = kind === 'skin' ? me.inventory.owned.includes(idPart)
        : me.inventory.passesPremium.includes(idPart);
      if (ownedAlready) return err(req, res, 409, 'already owned');
      if (balance() < SHOP[item]) return err(req, res, 402, 'not enough PawCoins');
      me.wallet.spent = (me.wallet.spent || 0) + SHOP[item];
      if (kind === 'skin') me.inventory.owned.push(idPart);
      else me.inventory.passesPremium.push(idPart);
      if (key) me.wallet.purchases[key] = { item, price: SHOP[item], at: now() };
      if (me.save) { me.save.coins = balance(); me.save.owned = [...me.inventory.owned];
        for (const pid of PASS_IDS) if (me.save.passes?.[pid])
          me.save.passes[pid].premium = me.inventory.passesPremium.includes(pid); }
      store.save();
      return send(req, res, 201, { ok: true, item, price: SHOP[item], ...progression() });
    }
    // Locker equip: only what the server inventory owns.
    if (m === 'POST' && joined === 'me/locker/equip') {
      const skin = String(body.skin || '');
      if (!me.inventory.owned.includes(skin)) return err(req, res, 403, 'skin not owned');
      me.save = me.save || sanitizeSave({});
      me.save.equipped = skin; me.saveRev = (me.saveRev || 0) + 1;
      me.saveUpdatedAt = now(); store.save();
      return send(req, res, 200, { ok: true, equipped: skin, rev: me.saveRev });
    }
    // Privacy: export everything of mine (no hashes/sessions), delete me.
    if (m === 'GET' && joined === 'me/export')
      return send(req, res, 200, { exportedAt: now(), user: pub(me),
        profile: me.profile, friends: me.friends, requestsIn: me.requestsIn,
        requestsOut: me.requestsOut, save: me.save, saveRev: me.saveRev || 0,
        records: me.records, progression: progression(), created: me.created });
    if (m === 'DELETE' && joined === 'me') {
      if (!eq(pbkdf2(String(body.password || ''), me.salt, me.iter), me.hash))
        return err(req, res, 401, 'password required to delete account');
      const name = me.name;
      delete db.users[name];
      for (const u of Object.values(db.users)) {
        u.friends = (u.friends || []).filter(x => x !== name);
        u.requestsIn = (u.requestsIn || []).filter(x => x !== name);
        u.requestsOut = (u.requestsOut || []).filter(x => x !== name);
      }
      for (const [pid, party] of Object.entries(db.parties)) {
        party.members = party.members.filter(x => x !== name);
        party.invites = party.invites.filter(x => x !== name);
        if (!party.members.length) delete db.parties[pid];
        else if (party.leader === name) party.leader = party.members[0];
      }
      for (const [rid, room] of Object.entries(db.rooms)) {
        room.players = room.players.filter(x => x !== name);
        if (!room.players.length) delete db.rooms[rid];
        else if (room.host === name) room.host = room.players[0];
      }
      store.save();
      return send(req, res, 200, { ok: true, deleted: name });
    }
    if (m === 'POST' && joined === 'presence') return send(req, res, 200, { ok: true, presence: 'online' });

    if (m === 'GET' && joined === 'friends') return send(req, res, 200, { friends: me.friends.map(n => pub(userByName(n))).filter(Boolean), requestsIn: me.requestsIn, requestsOut: me.requestsOut });
    if (m === 'POST' && r[0] === 'friends' && r[1]) {
      const target = userByName(String(body.name || '').trim().toLowerCase());
      if (!target) return err(req, res, 404, 'no such account');
      if (target.name === me.name) return err(req, res, 400, 'cannot friend yourself');
      target.friends = target.friends || []; target.requestsIn = target.requestsIn || []; target.requestsOut = target.requestsOut || [];
      const act = r[1];
      if (act === 'request') {
        if (me.friends.includes(target.name)) return err(req, res, 409, 'already friends');
        if (me.requestsIn.includes(target.name)) {
          me.requestsIn = me.requestsIn.filter(x => x !== target.name); target.requestsOut = target.requestsOut.filter(x => x !== me.name);
          me.friends.push(target.name); target.friends.push(me.name);
        } else if (!me.requestsOut.includes(target.name)) { me.requestsOut.push(target.name); target.requestsIn.push(me.name); }
      } else if (act === 'accept') {
        if (!me.requestsIn.includes(target.name)) return err(req, res, 404, 'no such request');
        me.requestsIn = me.requestsIn.filter(x => x !== target.name); target.requestsOut = target.requestsOut.filter(x => x !== me.name);
        if (!me.friends.includes(target.name)) me.friends.push(target.name);
        if (!target.friends.includes(me.name)) target.friends.push(me.name);
      } else if (act === 'decline') {
        me.requestsIn = me.requestsIn.filter(x => x !== target.name); target.requestsOut = target.requestsOut.filter(x => x !== me.name);
      } else if (act === 'remove') {
        me.friends = me.friends.filter(x => x !== target.name); target.friends = target.friends.filter(x => x !== me.name);
      } else return err(req, res, 404, 'unknown friends action');
      store.save(); return send(req, res, 200, { friends: me.friends, requestsIn: me.requestsIn, requestsOut: me.requestsOut });
    }

    if (m === 'GET' && joined === 'party/mine') return send(req, res, 200, { parties: Object.values(db.parties).filter(x => x.members.includes(me.name) || x.invites.includes(me.name)).map(partyPub) });
    if (m === 'POST' && joined === 'party') {
      const party = { id: id(5), leader: me.name, mode: String(body.mode || 'br').slice(0, 32), size: [1, 2, 3, 4].includes(body.size) ? body.size : 4, fill: !!body.fill, members: [me.name], invites: [], ready: { [me.name]: false }, created: now() };
      db.parties[party.id] = party; store.save(); return send(req, res, 201, { ...partyPub(party), party: partyPub(party) });
    }
    if (r[0] === 'party' && r[1]) {
      const party = db.parties[r[1]]; if (!party) return err(req, res, 404, 'no such party');
      if (m === 'GET' && r.length === 2) return send(req, res, 200, partyPub(party));
      const act = r[2];
      if (m === 'POST' && act === 'invite') {
        if (!party.members.includes(me.name)) return err(req, res, 403, 'not in party');
        const t = userByName(String(body.name || '').toLowerCase()); if (!t) return err(req, res, 404, 'no such account');
        if (!party.invites.includes(t.name) && !party.members.includes(t.name)) party.invites.push(t.name);
      } else if (m === 'POST' && act === 'join') {
        if (!party.invites.includes(me.name) && party.leader !== me.name) return err(req, res, 403, 'no invite');
        if (party.members.length >= party.size) return err(req, res, 409, 'party full');
        party.invites = party.invites.filter(x => x !== me.name);
        if (!party.members.includes(me.name)) { party.members.push(me.name); party.ready[me.name] = false; }
      } else if (m === 'POST' && act === 'leave') {
        party.members = party.members.filter(x => x !== me.name); delete party.ready[me.name];
        if (!party.members.length) delete db.parties[party.id]; else if (party.leader === me.name) party.leader = party.members[0];
        store.save(); return send(req, res, 200, { ok: true });
      } else if (m === 'POST' && act === 'ready') {
        if (!party.members.includes(me.name)) return err(req, res, 403, 'not in party');
        party.ready[me.name] = body.ready !== false;
      } else if (m === 'POST' && act === 'kick') {
        if (party.leader !== me.name) return err(req, res, 403, 'leader only');
        party.members = party.members.filter(x => x !== body.name); delete party.ready[body.name];
      } else if (m === 'PATCH' && r.length === 2) {
        if (party.leader !== me.name) return err(req, res, 403, 'leader only');
        if (body.mode) party.mode = String(body.mode).slice(0, 32);
        if ([1, 2, 3, 4].includes(body.size)) party.size = body.size;
        if (body.fill !== undefined) party.fill = !!body.fill;
      } else return err(req, res, 404, 'unknown party action');
      store.save(); return send(req, res, 200, partyPub(party));
    }

    if (m === 'POST' && joined === 'creative') {
      const title = String(body.title || '').trim().slice(0, 60);
      const data = body.data ?? body.code;
      if (!title || data === undefined) return err(req, res, 400, 'title and data required');
      if (Buffer.byteLength(JSON.stringify(data), 'utf8') > 200000) return err(req, res, 413, 'island too big (200KB)');
      const code = id(4) + '-' + id(2);
      db.creative[code] = { code, id: code, title, author: me.name, data, plays: 0, likes: [], created: now() };
      store.save(); return send(req, res, 201, { code, id: code, title, author: me.name });
    }
    if (m === 'POST' && r[0] === 'creative' && r[1] && (r[2] === 'play' || r[2] === 'like')) {
      const c = db.creative[r[1]]; if (!c) return err(req, res, 404, 'no such island');
      if (r[2] === 'play') c.plays++; else if (!c.likes.includes(me.name)) c.likes.push(me.name);
      store.save(); return send(req, res, 200, { code: c.code, plays: c.plays, likes: c.likes.length });
    }

    if (m === 'POST' && joined === 'rooms') {
      const room = { id: id(5), mode: String(body.mode || 'br').slice(0, 32), host: me.name, players: [me.name], max: Math.min(100, Math.max(2, body.max | 0 || 20)), state: body.state || {}, seq: 0, created: now() };
      db.rooms[room.id] = room; store.save(); return send(req, res, 201, roomPub(room));
    }
    if (r[0] === 'rooms' && r[1]) {
      const room = db.rooms[r[1]]; if (!room) return err(req, res, 404, 'no such room');
      const act = r[2];
      if (m === 'GET' && act === 'events') {
        if (!room.players.includes(me.name)) return err(req, res, 403, 'not in room');
        res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache', connection: 'keep-alive', 'access-control-allow-origin': corsFor(req) });
        res.write(`event: state\ndata: ${JSON.stringify(roomPub(room))}\n\n`);
        if (!sse.has(room.id)) sse.set(room.id, new Set());
        sse.get(room.id).add(res);
        const ping = setInterval(() => { try { res.write(': ping\n\n'); } catch {} }, 25000);
        req.on('close', () => { clearInterval(ping); sse.get(room.id)?.delete(res); });
        return;
      }
      if (m === 'GET' && !act) {
        if (!room.players.includes(me.name)) return err(req, res, 403, 'not in room');
        return send(req, res, 200, roomPub(room));
      }
      if (m === 'POST' && act === 'join') {
        if (room.players.length >= room.max && !room.players.includes(me.name)) return err(req, res, 409, 'room full');
        if (!room.players.includes(me.name)) room.players.push(me.name);
      } else if (m === 'POST' && act === 'leave') {
        room.players = room.players.filter(x => x !== me.name);
        if (!room.players.length) { delete db.rooms[room.id]; store.save(); return send(req, res, 200, { ok: true }); }
        if (room.host === me.name) room.host = room.players[0];
      } else if (m === 'POST' && act === 'state') {
        if (!room.players.includes(me.name)) return err(req, res, 403, 'not in room');
        room.state = { ...room.state, [me.name]: body.state ?? null }; room.seq++;
        store.save(); emit(room.id, 'state', roomPub(room));
        return send(req, res, 200, { seq: room.seq });
      } else return err(req, res, 404, 'unknown room action');
      store.save(); emit(room.id, 'state', roomPub(room)); return send(req, res, 200, roomPub(room));
    }
    return err(req, res, 404, 'not found');
  }

  const server = http.createServer((req, res) => {
    if (req.method === 'OPTIONS') { res.writeHead(204, { 'access-control-allow-origin': corsFor(req), 'vary': 'origin', 'access-control-allow-headers': 'content-type,authorization', 'access-control-allow-methods': 'GET,POST,PATCH,PUT,DELETE,OPTIONS' }); return res.end(); }
    if (!rate(rateKey(req))) return err(req, res, 429, 'rate limit');
    const url = new URL(req.url, 'http://x');
    const declared = req.headers['content-length'];
    if (declared !== undefined && (!/^\d+$/.test(declared) || Number(declared) > MAX_BODY_BYTES)) {
      req.resume(); return err(req, res, 413, 'request body too large');
    }
    const chunks = []; let bytes = 0, rejected = false;
    req.on('data', chunk => {
      if (rejected) return;
      bytes += chunk.length;
      if (bytes > MAX_BODY_BYTES) {
        rejected = true; chunks.length = 0;
        err(req, res, 413, 'request body too large');
        // Keep the connection reusable without retaining the oversized body.
        req.resume();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', async () => {
      if (rejected) return;
      let body = {};
      if (bytes) {
        try { body = JSON.parse(Buffer.concat(chunks, bytes).toString('utf8')); }
        catch { return err(req, res, 400, 'bad json'); }
        if (!body || typeof body !== 'object' || Array.isArray(body))
          return err(req, res, 400, 'json body must be an object');
      }
      try { await route(req, res, url, body); } catch (e) { if (!res.headersSent) err(req, res, 500, String(e.message || e)); }
    });
  });
  server.store = store;
  return server;
}
let _handleServer = null;
export const handle = (req, res) => { _handleServer = _handleServer || createServer(); _handleServer.emit('request', req, res); };

function openapi() {
  const paths = {};
  const add = (p, method, summary, auth = true) => { paths[p] = paths[p] || {}; paths[p][method] = { summary, responses: { 200: { description: 'OK' } }, ...(auth ? { security: [{ bearer: [] }] } : {}) }; };
  add('/health', 'get', 'Health + counts', false);
  add('/api/poi', 'get', 'BR POI (Kopalnia Soli...)', false);
  add('/api/emotes', 'get', 'Emotes', false);
  add('/api/v1/auth/register', 'post', 'Register {name,password,display?} -> {token,user}', false);
  add('/api/v1/auth/login', 'post', 'Login {name,password} -> {token,user}', false);
  add('/api/v1/auth/logout', 'post', 'Logout');
  add('/api/v1/me', 'get', 'My profile + friends + requests');
  add('/api/v1/me/profile', 'patch', 'Patch {display,icon,level}');
  add('/api/v1/me/save', 'get', 'Cloud save'); add('/api/v1/me/save', 'put', 'Cloud save {save,baseRev} validated, 409 on conflict');
  add('/api/v1/me/records', 'get', 'My records + best + progression; limit=1..100, before=exclusive record offset for older pages');
  add('/api/v1/me/records', 'post', 'Submit record {id,game,mode,score,accuracy,combo,mods} idempotent by id');
  add('/api/v1/me/progression', 'get', 'Server XP/coins/level/passTier + wallet/inventory');
  add('/api/v1/shop', 'get', 'Server shop catalog + balance');
  add('/api/v1/me/shop/buy', 'post', 'Buy {item,id} catalog price, idempotent');
  add('/api/v1/me/locker/equip', 'post', 'Equip owned skin {skin}');
  add('/api/v1/me/export', 'get', 'Export my data (no hashes)');
  add('/api/v1/me', 'delete', 'Delete account {password}');
  add('/api/v1/auth/logout-all', 'post', 'Logout all devices');
  add('/api/v1/players/{name}', 'get', 'Public profile', false);
  add('/api/v1/friends', 'get', 'Friends + requests');
  for (const a of ['request', 'accept', 'decline', 'remove']) add('/api/v1/friends/' + a, 'post', 'Friend ' + a + ' {name}');
  add('/api/v1/party', 'post', 'Create party {mode,size:1-4,fill}');
  add('/api/v1/party/mine', 'get', 'My parties + invites');
  add('/api/v1/party/{id}', 'get', 'Party'); add('/api/v1/party/{id}', 'patch', 'Leader: {mode,size,fill}');
  for (const a of ['invite', 'join', 'leave', 'ready', 'kick']) add('/api/v1/party/{id}/' + a, 'post', 'Party ' + a);
  add('/api/v1/creative', 'get', 'Discover islands', false); add('/api/v1/creative', 'post', 'Publish island {title,data}; serialized data max 200000 UTF-8 bytes');
  add('/api/v1/creative/{code}', 'get', 'Island', false);
  add('/api/v1/creative/{code}/play', 'post', 'Count play'); add('/api/v1/creative/{code}/like', 'post', 'Like');
  add('/api/v1/rooms', 'get', 'Rooms', false); add('/api/v1/rooms', 'post', 'Create room {mode,max}');
  add('/api/v1/rooms/{id}', 'get', 'Room state');
  for (const a of ['join', 'leave', 'state']) add('/api/v1/rooms/{id}/' + a, 'post', 'Room ' + a);
  add('/api/v1/rooms/{id}/events', 'get', 'SSE state stream');
  return { openapi: '3.0.3', info: { title: 'Pawverse API', version: '1.0.0', description: 'Konta, friends, party, creative, multiplayer. Bearer token z /auth/login.' }, servers: [{ url: '/' }], components: { securitySchemes: { bearer: { type: 'http', scheme: 'bearer' } } }, paths };
}
function docsHtml() {
  return `<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pawverse API</title><style>body{font-family:system-ui;background:#10131f;color:#fff;margin:0;padding:24px}h1{font-style:italic}code{background:#ffffff22;padding:2px 6px;border-radius:6px}a{color:#ffd60a}.card{background:#ffffff14;border-radius:16px;padding:16px;margin:12px 0;line-height:1.6}</style>
<h1>PAWVERSE API 🐾</h1><p>Konta, friends, party, creative, multiplayer. Jak Epic, tylko paw.</p>
<div class="card"><b>Start:</b> <code>POST /api/v1/auth/register</code> {name,password} → token, potem <code>Authorization: Bearer …</code></div>
<div class="card"><a href="/openapi.json">/openapi.json</a> · <a href="/health">/health</a> · <a href="/api/poi">/api/poi</a></div>
<div class="card">Friends <code>/api/v1/friends/request</code> · Party <code>/api/v1/party</code> · Creative <code>/api/v1/creative</code> · Rooms+SSE <code>/api/v1/rooms/{id}/events</code></div></html>`;
}
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const port = +(process.env.PORT || 8787), host = process.env.HOST || '0.0.0.0';
  createServer().listen(port, host, () => console.log(`pawverse-api http://${host}:${port} docs=/docs openapi=/openapi.json`));
}
