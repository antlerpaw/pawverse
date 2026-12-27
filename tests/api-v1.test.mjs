import test from 'node:test'; import assert from 'node:assert';
import { createServer, createStore } from '../api/server.mjs';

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
  await call('POST', `/api/v1/rooms/${rid}/join`, {}, bob);
  [c, j] = await call('POST', `/api/v1/rooms/${rid}/state`, { state: { x: 1, z: 2 } }, bob); assert.equal(j.seq, 1);
  [c, j] = await call('GET', `/api/v1/rooms/${rid}`, null, ala); assert.equal(j.state.bob.x, 1);
  [c, j] = await call('PUT', '/api/v1/me/save', { save: { xp: 42 } }, ala); assert.equal(c, 200);
  [c, j] = await call('GET', '/api/v1/me/save', null, ala); assert.equal(j.save.xp, 42);
  s.closeAllConnections(); s.close();
});
