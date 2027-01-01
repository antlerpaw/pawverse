import test from 'node:test'; import assert from 'node:assert';
import { createServer, createStore, sanitizeSave } from '../api/server.mjs';

test('cloud save sanitizer bounds UTF-8 bytes and tolerates malformed nested shapes', () => {
  const cyclic = {}; cyclic.self = cyclic;
  assert.equal(sanitizeSave(cyclic), null);
  assert.equal(sanitizeSave({ note: '🐾'.repeat(20_000) }), null);
  const save = sanitizeSave({ passes: [null], modeXp: [], stats: null, loadout: [] });
  assert.ok(save);
  assert.deepEqual(save.passes.br, { premium: false, autoClaim: false, claimedFree: [], claimedPremium: [], claimedBonus: [] });
  assert.deepEqual(save.modeXp, {}); assert.deepEqual(save.stats, {}); assert.deepEqual(save.loadout, {});
});

test('pawverse api v1: konta friends party creative rooms', async () => {
  const s = createServer({ store: createStore(null) });
  await new Promise(r => s.listen(0, r));
  const B = `http://127.0.0.1:${s.address().port}`;
  const call = async (m, p, body, tok) => {
    const r = await fetch(B + p, { method: m, headers: { 'content-type': 'application/json', ...(tok ? { authorization: 'Bearer ' + tok } : {}) }, body: body ? JSON.stringify(body) : undefined });
    return [r.status, await r.json().catch(() => ({}))];
  };
  let [c, j] = await call('GET', '/health'); assert.equal(c, 200); assert.equal(j.ok, true);
  [c, j] = await call('GET', '/openapi.json'); assert.equal(j.openapi, '3.0.3'); assert.ok(j.paths['/api/v1/party']);
  [c, j] = await call('POST', '/api/v1/auth/register', { name: 'ala', password: 'secret123' }); assert.equal(c, 201); const ala = j.token; assert.ok(ala);
  [c] = await call('POST', '/api/v1/auth/register', { name: 'ala', password: 'secret123' }); assert.equal(c, 409);
  [c, j] = await call('POST', '/api/v1/auth/register', { name: 'bob', password: 'secret123' }); const bob = j.token;
  [c] = await call('POST', '/api/v1/auth/login', { name: 'ala', password: 'wrong-pass' }); assert.equal(c, 401);
  [c] = await call('GET', '/api/v1/me'); assert.equal(c, 401);
  [c, j] = await call('POST', '/api/v1/friends/request', { name: 'bob' }, ala); assert.deepEqual(j.requestsOut, ['bob']);
  [c, j] = await call('POST', '/api/v1/friends/accept', { name: 'ala' }, bob); assert.deepEqual(j.friends, ['ala']);
  [c, j] = await call('POST', '/api/v1/party', { mode: 'br', size: 2, fill: true }, ala); assert.equal(c, 201); const pid = j.id;
  await call('POST', `/api/v1/party/${pid}/invite`, { name: 'bob' }, ala);
  [c, j] = await call('POST', `/api/v1/party/${pid}/join`, {}, bob); assert.deepEqual(j.members, ['ala', 'bob']);
  [c, j] = await call('POST', `/api/v1/party/${pid}/ready`, { ready: true }, bob); assert.equal(j.ready.bob, true);
  [c, j] = await call('POST', '/api/v1/creative', { title: 'Wyspa Ali', data: { tiles: [1, 2] } }, ala); assert.equal(c, 201); const code = j.code;
  [c, j] = await call('GET', '/api/v1/creative'); assert.equal(j.islands[0].code, code);
  [c, j] = await call('POST', `/api/v1/creative/${code}/play`, {}, bob); assert.equal(j.plays, 1);
  [c, j] = await call('POST', '/api/v1/rooms', { mode: 'br', max: 20 }, ala); const rid = j.id;
  [c] = await call('GET', `/api/v1/rooms/${rid}`, null, bob); assert.equal(c, 403, 'room state is private to members');
  [c] = await call('GET', `/api/v1/rooms/${rid}/events`, null, bob); assert.equal(c, 403, 'non-members cannot subscribe to room state');
  [c, j] = await call('POST', `/api/v1/rooms/${rid}/join`, {}, bob); assert.equal(c, 200);
  [c, j] = await call('GET', `/api/v1/rooms/${rid}`, null, bob); assert.equal(c, 200); assert.deepEqual(j.players, ['ala', 'bob']);
  [c, j] = await call('POST', `/api/v1/rooms/${rid}/state`, { state: { x: 1, z: 2 } }, bob); assert.equal(j.seq, 1);
  [c, j] = await call('GET', `/api/v1/rooms/${rid}`, null, ala); assert.equal(j.state.bob.x, 1);
  [c] = await call('POST', `/api/v1/rooms/${rid}/leave`, {}, bob); assert.equal(c, 200);
  [c] = await call('GET', `/api/v1/rooms/${rid}`, null, bob); assert.equal(c, 403, 'leaving revokes room state access');
  [c, j] = await call('PUT', '/api/v1/me/save', { save: { xp: 42 } }, ala); assert.equal(c, 200);
  [c, j] = await call('GET', '/api/v1/me/save', null, ala); assert.equal(j.save.xp, 42);
  s.closeAllConnections(); s.close();
});

test('records + progression server truth, idempotent', async () => {
  const s = createServer({ store: createStore(null) });
  await new Promise(r => s.listen(0, r));
  const B = `http://127.0.0.1:${s.address().port}`;
  const call = async (m, p, body, tok) => {
    const r = await fetch(B + p, { method: m, headers: { 'content-type': 'application/json', ...(tok ? { authorization: 'Bearer ' + tok } : {}) }, body: body ? JSON.stringify(body) : undefined });
    return [r.status, await r.json().catch(() => ({}))];
  };
  let [c, j] = await call('POST', '/api/v1/auth/register', { name: 'rhythmcat', password: 'secret123' });
  const tok = j.token;
  [c, j] = await call('POST', '/api/v1/me/records', { id: 'run-1', game: 'paw-rhythm', mode: 'mania', score: 950000, accuracy: 98.5, combo: 800, mods: ['HD'] }, tok);
  assert.equal(c, 201); assert.ok(j.xp > 0); assert.equal(j.records, 1);
  const xp1 = j.xp;
  [c, j] = await call('POST', '/api/v1/me/records', { id: 'run-1', game: 'paw-rhythm', mode: 'mania', score: 950000, accuracy: 98.5, combo: 800 }, tok);
  assert.equal(j.duplicate, true); assert.equal(j.xp, xp1); assert.equal(j.records, 1);
  [c] = await call('POST', '/api/v1/me/records', { game: 'paw-rhythm', mode: 'mania', score: -5 }, tok);
  assert.equal(c, 400);
  [c, j] = await call('GET', '/api/v1/me/progression', null, tok);
  assert.equal(j.best['paw-rhythm/mania'].score, 950000);
  assert.equal(j.coins, 300 + Math.floor(j.xp / 10), 'welcome 300 + record coins');
  [c, j] = await call('PATCH', '/api/v1/me/profile', { level: 999 }, tok);
  assert.notEqual(j.level, 999);
  s.closeAllConnections(); s.close();
});

test('record history supports bounded pages from newest to oldest', async () => {
  const s = createServer({ store: createStore(null) });
  await new Promise(r => s.listen(0, r));
  const B = `http://127.0.0.1:${s.address().port}`;
  const call = async (m, p, body, tok) => {
    const r = await fetch(B + p, { method: m, headers: { 'content-type': 'application/json', ...(tok ? { authorization: 'Bearer ' + tok } : {}) }, body: body ? JSON.stringify(body) : undefined });
    return [r.status, await r.json().catch(() => ({}))];
  };
  try {
    const [, account] = await call('POST', '/api/v1/auth/register', { name: 'historycat', password: 'secret123' });
    for (let i = 1; i <= 5; i++) {
      const [status] = await call('POST', '/api/v1/me/records', { id: `history-${i}`, game: 'paw-rhythm', mode: 'classic', score: i * 1000 }, account.token);
      assert.equal(status, 201);
    }
    let [status, page] = await call('GET', '/api/v1/me/records?limit=2', null, account.token);
    assert.equal(status, 200); assert.deepEqual(page.records.map(x => x.id), ['history-4', 'history-5']); assert.equal(page.nextBefore, 3);
    [, page] = await call('GET', `/api/v1/me/records?limit=2&before=${page.nextBefore}`, null, account.token);
    assert.deepEqual(page.records.map(x => x.id), ['history-2', 'history-3']); assert.equal(page.nextBefore, 1);
    [, page] = await call('GET', `/api/v1/me/records?limit=2&before=${page.nextBefore}`, null, account.token);
    assert.deepEqual(page.records.map(x => x.id), ['history-1']); assert.equal(page.nextBefore, null);
    for (const query of ['limit=0', 'limit=101', 'limit=2.5', 'before=-1', 'before=nope']) {
      [status, page] = await call('GET', `/api/v1/me/records?${query}`, null, account.token);
      assert.equal(status, 400, query); assert.ok(page.error);
    }
  } finally { s.closeAllConnections(); s.close(); }
});

test('accounts v2: sessions, validated save rev, wallet shop, export delete', async () => {
  const s = createServer({ store: createStore(null) });
  await new Promise(r => s.listen(0, r));
  const B = `http://127.0.0.1:${s.address().port}`;
  const call = async (m, p, body, tok, headers = {}) => {
    const r = await fetch(B + p, { method: m, headers: { 'content-type': 'application/json', ...(tok ? { authorization: 'Bearer ' + tok } : {}), ...headers }, body: body ? JSON.stringify(body) : undefined });
    return [r.status, await r.json().catch(() => ({})), r.headers];
  };
  try {
    let [c, j, h] = await call('GET', '/health', null, null, { origin: 'https://evil.example' });
    assert.equal(h.get('access-control-allow-origin'), 'https://antlerpaw.github.io');
    [c, j] = await call('POST', '/api/v1/auth/register', { name: 'kotka', password: 'secret123' });
    assert.equal(c, 201); const tok1 = j.token;
    [c, j] = await call('POST', '/api/v1/auth/login', { name: 'kotka', password: 'secret123' });
    const tok2 = j.token; assert.notEqual(tok1, tok2);
    [c] = await call('GET', '/api/v1/me', null, tok1); assert.equal(c, 200, 'old session survives new login');
    // migration: inflated local coins capped, junk keys dropped
    [c, j] = await call('PUT', '/api/v1/me/save', { baseRev: 0, save: { xp: 999999, coins: 999999, owned: ['pink', 'sky'], evil: '<script>', passes: { music: { premium: true, claimedFree: [1, 99] } } } }, tok1);
    assert.equal(c, 200); assert.equal(j.rev, 1);
    assert.equal(j.save.coins, 20000); assert.equal(j.save.evil, undefined);
    assert.ok(j.save.owned.includes('sky')); assert.equal(j.save.passes.music.premium, true);
    assert.deepEqual(j.save.passes.music.claimedFree, [1]);
    // stale rev conflict, then server truth: client cannot inflate coins/owned
    [c] = await call('PUT', '/api/v1/me/save', { baseRev: 0, save: { xp: 1 } }, tok1); assert.equal(c, 409);
    for (const baseRev of [-1, 1.5, '1', Number.MAX_SAFE_INTEGER + 1]) {
      [c, j] = await call('PUT', '/api/v1/me/save', { baseRev, save: { xp: 1 } }, tok1);
      assert.equal(c, 400, `invalid baseRev ${baseRev}`);
      assert.match(j.error, /baseRev/);
    }
    [c, j] = await call('PUT', '/api/v1/me/save', { baseRev: 1, save: { xp: 5000, coins: 999999, owned: ['pink', 'kintsugi'], passes: { br: { premium: true } } } }, tok1);
    assert.equal(j.save.coins, 20000); assert.ok(!j.save.owned.includes('kintsugi'));
    assert.equal(j.save.passes.br.premium, false);
    // shop buy catalog price + idempotent, equip owned only
    [c, j] = await call('POST', '/api/v1/me/shop/buy', { item: 'skin:kintsugi', id: 'buy-1' }, tok1);
    assert.equal(c, 201); assert.equal(j.coins, 18800);
    [c, j] = await call('POST', '/api/v1/me/shop/buy', { item: 'skin:kintsugi', id: 'buy-1' }, tok1);
    assert.equal(j.duplicate, true); assert.equal(j.coins, 18800);
    [c] = await call('POST', '/api/v1/me/shop/buy', { item: 'skin:free-money' }, tok1); assert.equal(c, 400);
    [c] = await call('POST', '/api/v1/me/locker/equip', { skin: 'kintsugi' }, tok1); assert.equal(c, 200);
    [c] = await call('POST', '/api/v1/me/locker/equip', { skin: 'gold' }, tok1); assert.equal(c, 403);
    // export has no secrets, delete needs password
    [c, j] = await call('GET', '/api/v1/me/export', null, tok1);
    assert.equal(c, 200); assert.ok(!JSON.stringify(j).includes('hash'));
    assert.ok(!JSON.stringify(j).includes('secret123'));
    [c] = await call('DELETE', '/api/v1/me', { password: 'wrong-pass' }, tok1); assert.equal(c, 401);
    [c, j] = await call('POST', '/api/v1/auth/logout', {}, tok1); assert.equal(j.sessions, 1);
    [c] = await call('GET', '/api/v1/me', null, tok1); assert.equal(c, 401);
    [c] = await call('GET', '/api/v1/me', null, tok2); assert.equal(c, 200);
    [c] = await call('DELETE', '/api/v1/me', { password: 'secret123' }, tok2); assert.equal(c, 200);
    [c] = await call('GET', '/api/v1/me', null, tok2); assert.equal(c, 401);
  } finally { s.closeAllConnections(); s.close(); }
});
