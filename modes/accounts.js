// PawAccounts: real accounts, Epic-style. No hardcoded people.
// Local-first: PBKDF2-SHA256 (WebCrypto) salt+hash only, never plaintext.
// Session token random, only its SHA-256 stored. Friends by username:
// the other account must exist (local registry or hub). Cloud save
// export/import + hub API client (PawSnap Hub /api/v1/players/*, needs
// live hub on VPS; GitHub Pages is static so local registry is the
// working path there, export/import moves saves between devices).
(function (root) {
  'use strict';
  var DB_KEY = 'pawaccounts.v1', SES_KEY = 'pawaccounts.session';
  var ITER = 120000, NAME_RE = /^[a-z0-9][a-z0-9_-]{2,23}$/;
  function store() {
    try { return root.localStorage; } catch (e) { return null; }
  }
  var mem = {};
  var fallback = { getItem: function (k) { return mem[k] || null; },
    setItem: function (k, v) { mem[k] = String(v); },
    removeItem: function (k) { delete mem[k]; } };
  function ls() { return store() || fallback; }
  function load() {
    try { return JSON.parse(ls().getItem(DB_KEY)) || { users: {} }; }
    catch (e) { return { users: {} }; }
  }
  function persist(db) { ls().setItem(DB_KEY, JSON.stringify(db)); }
  function norm(name) { return String(name || '').trim().toLowerCase(); }
  function hex(buf) {
    return Array.from(new Uint8Array(buf)).map(function (b) {
      return b.toString(16).padStart(2, '0'); }).join('');
  }
  function unhex(h) {
    var a = new Uint8Array(h.length / 2);
    for (var i = 0; i < a.length; i++) a[i] = parseInt(h.substr(i * 2, 2), 16);
    return a;
  }
  function subtle() {
    var c = root.crypto || (typeof crypto !== 'undefined' ? crypto : null);
    if (!c || !c.subtle) throw new Error('WebCrypto unavailable (need https/localhost)');
    return c;
  }
  async function pbkdf2(password, saltHex, iter) {
    var c = subtle();
    var key = await c.subtle.importKey('raw',
      new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    var bits = await c.subtle.deriveBits(
      { name: 'PBKDF2', hash: 'SHA-256', salt: unhex(saltHex),
        iterations: iter }, key, 256);
    return hex(bits);
  }
  async function sha256(text) {
    return hex(await subtle().subtle.digest('SHA-256',
      new TextEncoder().encode(text)));
  }
  function randomHex(bytes) {
    var a = new Uint8Array(bytes); subtle().getRandomValues(a); return hex(a.buffer);
  }
  function publicProfile(u) {
    return { name: u.name, display: u.profile.display, icon: u.profile.icon,
      level: u.profile.level, created: u.created };
  }
  async function startSession(db, name) {
    var token = randomHex(32);
    db.users[name].sessionHash = await sha256(token);
    db.users[name].sessionExp = Date.now() + 30 * 864e5;
    persist(db);
    ls().setItem(SES_KEY, JSON.stringify({ name: name, token: token }));
    return publicProfile(db.users[name]);
  }
  async function register(name, password, display) {
    name = norm(name);
    if (!NAME_RE.test(name)) throw new Error('username: 3-24 chars a-z0-9_-');
    if (!password || password.length < 8) throw new Error('password: min 8 chars');
    var db = load();
    if (db.users[name]) throw new Error('username taken');
    var salt = randomHex(16);
    db.users[name] = { name: name, salt: salt, iter: ITER,
      hash: await pbkdf2(password, salt, ITER),
      created: new Date().toISOString(),
      profile: { display: String(display || name).slice(0, 24),
        icon: '🐾', level: 1 },
      friends: [], requestsIn: [], requestsOut: [], save: null };
    persist(db);
    return startSession(db, name);
  }
  async function login(name, password) {
    name = norm(name);
    var db = load(), u = db.users[name];
    if (!u) throw new Error('no such account');
    var h = await pbkdf2(password || '', u.salt, u.iter);
    if (h !== u.hash) throw new Error('wrong password');
    return startSession(db, name);
  }
  async function current() {
    var raw = ls().getItem(SES_KEY); if (!raw) return null;
    var ses; try { ses = JSON.parse(raw); } catch (e) { return null; }
    var db = load(), u = db.users[ses.name];
    if (!u || !u.sessionHash || u.sessionExp < Date.now()) return null;
    if (await sha256(ses.token) !== u.sessionHash) return null;
    return publicProfile(u);
  }
  function logout() {
    var raw = ls().getItem(SES_KEY);
    if (raw) { try { var db = load(), n = JSON.parse(raw).name;
      if (db.users[n]) { delete db.users[n].sessionHash; persist(db); } }
      catch (e) {} }
    ls().removeItem(SES_KEY);
  }
  function exists(name) { return !!load().users[norm(name)]; }
  function profile(name) {
    var u = load().users[norm(name)];
    return u ? publicProfile(u) : null;
  }
  function setProfile(name, patch) {
    var db = load(), u = db.users[norm(name)]; if (!u) return null;
    if (patch.display) u.profile.display = String(patch.display).slice(0, 24);
    if (patch.icon) u.profile.icon = String(patch.icon).slice(0, 4);
    if (patch.level) u.profile.level = Math.max(1, patch.level | 0);
    persist(db); return publicProfile(u);
  }
  // Friends by username: target account must exist. Request lands in
  // their requestsIn (same device registry) / hub when online.
  function addFriend(me, target) {
    me = norm(me); target = norm(target);
    if (me === target) throw new Error('that is you');
    var db = load();
    if (!db.users[me]) throw new Error('log in first');
    if (!db.users[target]) throw new Error('no account named ' + target);
    var a = db.users[me], b = db.users[target];
    if (a.friends.includes(target)) return 'already-friends';
    if (a.requestsIn.includes(target)) { acceptFriend(me, target); return 'accepted'; }
    if (!a.requestsOut.includes(target)) a.requestsOut.push(target);
    if (!b.requestsIn.includes(me)) b.requestsIn.push(me);
    persist(db); return 'requested';
  }
  function acceptFriend(me, target) {
    me = norm(me); target = norm(target);
    var db = load(), a = db.users[me], b = db.users[target];
    if (!a || !b) throw new Error('no such account');
    a.requestsIn = a.requestsIn.filter(function (x) { return x !== target; });
    a.requestsOut = a.requestsOut.filter(function (x) { return x !== target; });
    b.requestsIn = b.requestsIn.filter(function (x) { return x !== me; });
    b.requestsOut = b.requestsOut.filter(function (x) { return x !== me; });
    if (!a.friends.includes(target)) a.friends.push(target);
    if (!b.friends.includes(me)) b.friends.push(me);
    persist(db); return 'friends';
  }
  function removeFriend(me, target) {
    me = norm(me); target = norm(target);
    var db = load();
    [me, target].forEach(function (n) { var u = db.users[n]; if (!u) return;
      u.friends = u.friends.filter(function (x) { return x !== (n === me ? target : me); });
      u.requestsIn = u.requestsIn.filter(function (x) { return x !== (n === me ? target : me); });
      u.requestsOut = u.requestsOut.filter(function (x) { return x !== (n === me ? target : me); });
    });
    persist(db);
  }
  function social(name) {
    var u = load().users[norm(name)];
    if (!u) return { friends: [], requestsIn: [], requestsOut: [] };
    return { friends: u.friends.slice(), requestsIn: u.requestsIn.slice(),
      requestsOut: u.requestsOut.slice() };
  }
  // Cloud save: attach the pawverse blob to the account, export/import
  // as JSON code (moves between devices until hub VPS is live).
  function putSave(name, save) {
    var db = load(), u = db.users[norm(name)]; if (!u) return false;
    u.save = { at: new Date().toISOString(), data: save }; persist(db);
    return true;
  }
  function getSave(name) {
    var u = load().users[norm(name)];
    return u && u.save ? u.save.data : null;
  }
  // Account save is the source of truth, not a link: cosmetics, owned
  // skins, passes and unlocked songs live on the account (local registry
  // here, hub/API save when the VPS is live). Merge is a union so a
  // claim made as guest or on another device is never lost on login.
  var SONG_BY_COSMETIC = { 'music:Paw Night Song': 'paw-night',
    'music:Mofumofu Rave Song': 'mofumofu-rave',
    'music:Aurora Anthem': 'aurora-anthem' };
  function union(a, b) {
    var out = Array.isArray(a) ? a.slice() : [];
    (Array.isArray(b) ? b : []).forEach(function (x) { if (!out.includes(x)) out.push(x); });
    return out;
  }
  function songsOf(save) {
    var songs = union([], (save && save.songs) || []);
    union([], save && save.cosmetics).forEach(function (c) {
      if (SONG_BY_COSMETIC[c] && !songs.includes(SONG_BY_COSMETIC[c]))
        songs.push(SONG_BY_COSMETIC[c]);
    });
    return songs;
  }
  function mergeSave(a, b) {
    a = a || {}; b = b || {};
    // Balances and preferences can decrease. A fresh device's welcome grant
    // must not undo a purchase when an existing account is restored.
    function walletTime(s) {
      if (!Number.isFinite(s.coins)) return -1;
      if (s.coins === 300 && !s.xp && !s.bones && !s.coinsEarned &&
          !s.crew && !union([],s.owned).some(function (id) { return id !== 'pink'; })) return 0;
      return Date.parse(s.walletAt || s.savedAt) || 1;
    }
    var newer = walletTime(b) >= walletTime(a) ? b : a;
    var older = newer === b ? a : b;
    var out = Object.assign({}, older, newer);
    if (Number.isFinite(newer.coins)) {
      out.coins = newer.coins;
      out.coinsEarned = newer.coinsEarned || 0;
      out.walletAt = newer.walletAt || newer.savedAt;
    }
    ['cosmetics', 'owned', 'wishlist', 'favs', 'questClaimed', 'events', 'visited', 'claimedFree', 'claimedPremium']
      .forEach(function (k) { out[k] = union(a[k], b[k]); });
    out.songs = union(songsOf(a), songsOf(b));
    ['xp', 'bones'].forEach(function (k) {
      out[k] = Math.max(a[k] || 0, b[k] || 0);
    });
    out.stats = Object.assign({}, a.stats);
    Object.keys(b.stats || {}).forEach(function (k) {
      out.stats[k] = Math.max(out.stats[k] || 0, b.stats[k] || 0);
    });
    out.modeXp = Object.assign({}, a.modeXp);
    Object.keys(b.modeXp || {}).forEach(function (k) {
      out.modeXp[k] = Math.max(out.modeXp[k] || 0, b.modeXp[k] || 0);
    });
    out.passes = {};
    var ids = union(Object.keys(a.passes || {}), Object.keys(b.passes || {}));
    ids.forEach(function (id) {
      var pa = (a.passes || {})[id] || {}, pb = (b.passes || {})[id] || {};
      out.passes[id] = { premium: !!(pa.premium || pb.premium),
        autoClaim: !!(newer.passes && newer.passes[id] &&
          newer.passes[id].autoClaim !== undefined ? newer.passes[id].autoClaim : pa.autoClaim || pb.autoClaim),
        claimedFree: union(pa.claimedFree, pb.claimedFree),
        claimedPremium: union(pa.claimedPremium, pb.claimedPremium),
        claimedBonus: union(pa.claimedBonus, pb.claimedBonus) };
    });
    out.loadout = Object.assign({}, older.loadout, newer.loadout);
    out.savedAt = new Date().toISOString();
    return out;
  }
  // Merge local progress into the account and persist it there.
  // Returns the merged save so the game can adopt it immediately.
  function syncSave(name, localSave) {
    var merged = mergeSave(getSave(name), localSave || {});
    if (!putSave(name, merged)) return null;
    return merged;
  }
  function exportCode(name) {
    var u = load().users[norm(name)]; if (!u) throw new Error('no account');
    return JSON.stringify({ v: 1, kind: 'pawaccounts-save', user: u.name,
      profile: u.profile, friends: u.friends, save: u.save });
  }
  function importCode(name, code) {
    var doc = JSON.parse(code);
    if (!doc || doc.kind !== 'pawaccounts-save') throw new Error('bad save code');
    var db = load(), u = db.users[norm(name)]; if (!u) throw new Error('log in first');
    if (doc.profile) u.profile = doc.profile;
    if (doc.save) u.save = doc.save;
    (doc.friends || []).forEach(function (f) {
      if (db.users[f] && !u.friends.includes(f)) u.friends.push(f); });
    persist(db); return publicProfile(u);
  }
  // Hub API client: same account on the PawSnap Hub server (VPS).
  function hub(base) {
    base = String(base || '').replace(/\/$/, '');
    async function call(path, body, token) {
      var r = await fetch(base + path, { method: body ? 'POST' : 'GET',
        headers: Object.assign({ 'Content-Type': 'application/json' },
          token ? { Authorization: 'Bearer ' + token } : {}),
        body: body ? JSON.stringify(body) : undefined });
      var j = await r.json().catch(function () { return {}; });
      if (!r.ok) throw new Error(j.error || ('hub ' + r.status));
      return j;
    }
    return {
      register: function (n, p) { return call('/api/v1/players/register', { name: n, password: p }); },
      login: function (n, p) { return call('/api/v1/players/login', { name: n, password: p }); },
      me: function (t) { return call('/api/v1/players/me', null, t); },
      addFriend: function (t, n) { return call('/api/v1/players/friends', { name: n }, t); },
      acceptFriend: function (t, n) { return call('/api/v1/players/friends/accept', { name: n }, t); },
      putSave: function (t, save) { return call('/api/v1/players/save', { save: save }, t); },
      getSave: function (t) { return call('/api/v1/players/save', null, t); }
    };
  }
  var api = { register: register, login: login, logout: logout,
    current: current, exists: exists, profile: profile,
    setProfile: setProfile, addFriend: addFriend,
    acceptFriend: acceptFriend, removeFriend: removeFriend,
    social: social, putSave: putSave, getSave: getSave,
    mergeSave: mergeSave, syncSave: syncSave, songsOf: songsOf,
    exportCode: exportCode, importCode: importCode, hub: hub,
    _load: load, _norm: norm };
  root.PawAccounts = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
