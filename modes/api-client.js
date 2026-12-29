// Pawverse API client: konta/friends/party/creative/multiplayer na VPS.
// Ustaw baze: localStorage pawverse.api = "https://api.example.com"
// albo ?api=https://... Bez bazy: null (gra dziala lokalnie jak dotad).
(function (root) {
  'use strict';
  function base() {
    try {
      var q = new URLSearchParams(root.location.search).get('api');
      if (q) root.localStorage.setItem('pawverse.api', q);
      return (q || root.localStorage.getItem('pawverse.api') || '').replace(/\/+$/, '') || null;
    } catch (e) { return null; }
  }
  var token = null;
  try { token = root.localStorage.getItem('pawverse.api.token'); } catch (e) {}
  async function call(method, path, body) {
    var b = base(); if (!b) throw new Error('no api base (set ?api=https://...)');
    var r = await root.fetch(b + path, { method: method, keepalive: method === 'PUT' && path === '/api/v1/me/save', headers: { 'content-type': 'application/json', ...(token ? { authorization: 'Bearer ' + token } : {}) }, body: body ? JSON.stringify(body) : undefined });
    var j = await r.json().catch(function () { return {}; });
    if (!r.ok) throw new Error(j.error || ('api ' + r.status));
    return j;
  }
  var api = {
    base: base,
    health: function () { return call('GET', '/health'); },
    register: async function (name, password, display) { var j = await call('POST', '/api/v1/auth/register', { name: name, password: password, display: display }); token = j.token; try { root.localStorage.setItem('pawverse.api.token', token); } catch (e) {} return j.user; },
    login: async function (name, password) { var j = await call('POST', '/api/v1/auth/login', { name: name, password: password }); token = j.token; try { root.localStorage.setItem('pawverse.api.token', token); } catch (e) {} return j.user; },
    me: function () { return call('GET', '/api/v1/me'); },
    hasToken: function () { return !!token; },
    getSave: function () { return call('GET', '/api/v1/me/save'); },
    putSave: function (save) { return call('PUT', '/api/v1/me/save', { save: save }); },
    friends: function () { return call('GET', '/api/v1/friends'); },
    friend: function (act, name) { return call('POST', '/api/v1/friends/' + act, { name: name }); },
    partyCreate: function (mode, size, fill) { return call('POST', '/api/v1/party', { mode: mode, size: size, fill: fill }); },
    party: function (id, act, body) { return act ? call('POST', '/api/v1/party/' + id + '/' + act, body || {}) : call('GET', '/api/v1/party/' + id); },
    creativeList: function () { return call('GET', '/api/v1/creative'); },
    creativePublish: function (title, data) { return call('POST', '/api/v1/creative', { title: title, data: data }); },
    roomCreate: function (mode, max) { return call('POST', '/api/v1/rooms', { mode: mode, max: max }); },
    room: function (id, act, body) { return act ? call('POST', '/api/v1/rooms/' + id + '/' + act, body || {}) : call('GET', '/api/v1/rooms/' + id); },
    roomEvents: function (id, onState) { // SSE; token w naglowku niedostepny w EventSource, serwer wymaga auth - uzyj fetch stream w pelnej wersji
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
