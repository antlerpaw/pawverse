// Pawverse API client: konta/friends/party/creative/multiplayer na VPS.
// Domyslna baza: https://api.antlerpaw.dynv6.net (warm-135).
// Nadpisz: ?api=https://... albo localStorage pawverse.api, ?api=off wylacza.
(function (root) {
  'use strict';
  var DEFAULT_BASE = 'https://api.antlerpaw.dynv6.net';
  function base() {
    try {
      var q = new URLSearchParams(root.location.search).get('api');
      if (q === 'off') { root.localStorage.setItem('pawverse.api', 'off'); return null; }
      if (q) root.localStorage.setItem('pawverse.api', q);
      var saved = q || root.localStorage.getItem('pawverse.api');
      if (saved === 'off') return null;
      return (saved || DEFAULT_BASE).replace(/\/+$/, '');
    } catch (e) { return DEFAULT_BASE; }
  }
  var token = null, saveRev = null;
  try {
    token = root.localStorage.getItem('pawverse.api.token');
    var r = root.localStorage.getItem('pawverse.api.rev');
    saveRev = r === null ? null : +r;
  } catch (e) {}
  function setToken(t) {
    token = t;
    try {
      if (t) root.localStorage.setItem('pawverse.api.token', t);
      else root.localStorage.removeItem('pawverse.api.token');
    } catch (e) {}
  }
  function setRev(v) {
    saveRev = v;
    try {
      if (v === null || v === undefined) root.localStorage.removeItem('pawverse.api.rev');
      else root.localStorage.setItem('pawverse.api.rev', String(v));
    } catch (e) {}
  }
  async function call(method, path, body) {
    var b = base(); if (!b) throw new Error('no api base (set ?api=https://...)');
    var r = await root.fetch(b + path, { method: method, keepalive: method === 'PUT' && path === '/api/v1/me/save', headers: { 'content-type': 'application/json', ...(token ? { authorization: 'Bearer ' + token } : {}) }, body: body ? JSON.stringify(body) : undefined });
    var b = base(); if (!b) throw new Error('api off (?api=off)');
    var r = await root.fetch(b + path, { method: method, headers: { 'content-type': 'application/json', ...(token ? { authorization: 'Bearer ' + token } : {}) }, body: body ? JSON.stringify(body) : undefined });
    var j = await r.json().catch(function () { return {}; });
    if (!r.ok) { var e = new Error(j.error || ('api ' + r.status)); e.status = r.status; e.data = j; throw e; }
    return j;
  }
  // Backup local progress before any cloud merge/migration overwrites it.
  function backupLocal() {
    try {
      var cur = root.localStorage.getItem('pawverse');
      if (cur) root.localStorage.setItem('pawverse.backup.' + Date.now(), cur);
    } catch (e) {}
  }
  var api = {
    base: base,
    DEFAULT_BASE: DEFAULT_BASE,
    health: function () { return call('GET', '/health'); },
    register: async function (name, password, display) { var j = await call('POST', '/api/v1/auth/register', { name: name, password: password, display: display }); setToken(j.token); setRev(0); return j.user; },
    login: async function (name, password) { var j = await call('POST', '/api/v1/auth/login', { name: name, password: password }); setToken(j.token); setRev(null); return j.user; },
    logout: async function () { try { await call('POST', '/api/v1/auth/logout', {}); } finally { setToken(null); setRev(null); } },
    me: function () { return call('GET', '/api/v1/me'); },
    hasToken: function () { return !!token; },
    getSave: async function () { var j = await call('GET', '/api/v1/me/save'); setRev(j.rev); return j; },
    // Optimistic concurrency: sends last known rev, on 409 caller merges
    // e.data.save and retries. Returns server save + progression.
    putSave: async function (save) {
      var body = { save: save };
      if (saveRev !== null && saveRev !== undefined) body.baseRev = saveRev;
      var j = await call('PUT', '/api/v1/me/save', body);
      setRev(j.rev);
      return j;
    },
    progression: function () { return call('GET', '/api/v1/me/progression'); },
    records: function () { return call('GET', '/api/v1/me/records'); },
    submitRecord: function (rec) { return call('POST', '/api/v1/me/records', rec); },
    shop: function () { return call('GET', '/api/v1/shop'); },
    buy: function (item, id) { return call('POST', '/api/v1/me/shop/buy', { item: item, id: id || ('buy-' + Date.now() + '-' + Math.random().toString(16).slice(2)) }); },
    equip: function (skin) { return call('POST', '/api/v1/me/locker/equip', { skin: skin }); },
    exportData: function () { return call('GET', '/api/v1/me/export'); },
    deleteAccount: async function (password) { var j = await call('DELETE', '/api/v1/me', { password: password }); setToken(null); setRev(null); return j; },
    backupLocal: backupLocal,
    friends: function () { return call('GET', '/api/v1/friends'); },
    friend: function (act, name) { return call('POST', '/api/v1/friends/' + act, { name: name }); },
    partyCreate: function (mode, size, fill) { return call('POST', '/api/v1/party', { mode: mode, size: size, fill: fill }); },
    party: function (id, act, body) { return act ? call('POST', '/api/v1/party/' + id + '/' + act, body || {}) : call('GET', '/api/v1/party/' + id); },
    creativeList: function () { return call('GET', '/api/v1/creative'); },
    creativePublish: function (title, data) { return call('POST', '/api/v1/creative', { title: title, data: data }); },
    roomCreate: function (mode, max) { return call('POST', '/api/v1/rooms', { mode: mode, max: max }); },
    room: function (id, act, body) { return act ? call('POST', '/api/v1/rooms/' + id + '/' + act, body || {}) : call('GET', '/api/v1/rooms/' + id); },
    roomEvents: function (id, onState) {
      var b = base(); if (!b) return null;
      return root.fetch(b + '/api/v1/rooms/' + id + '/events', { headers: { authorization: 'Bearer ' + token } }).then(async function (r) {
        var reader = r.body.getReader(), dec = new TextDecoder(), buf = '';
        for (;;) { var x = await reader.read(); if (x.done) break; buf += dec.decode(x.value, { stream: true });
          var parts = buf.split('\n\n'); buf = parts.pop();
          for (var i = 0; i < parts.length; i++) { var m = parts[i].match(/data: (.*)/); if (m) try { onState(JSON.parse(m[1])); } catch (e) {} } }
      });
    }
  };
  root.PawAPI = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
