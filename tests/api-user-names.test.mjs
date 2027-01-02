import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer, createStore } from '../api/server.mjs';

test('account lookups ignore inherited properties and support valid matching names', async t => {
  const server = createServer({ store: createStore(null) });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => { server.closeAllConnections(); server.close(); });
  const base = `http://127.0.0.1:${server.address().port}`;
  async function call(path, body, token) {
    const response = await fetch(base + path, {
      method: body ? 'POST' : 'GET',
      headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    return [response.status, await response.json()];
  }
  const credentials = { name: 'constructor', password: 'secret123' };
  assert.equal((await call('/api/v1/players/constructor'))[0], 404);
  assert.equal((await call('/api/v1/auth/login', credentials))[0], 401);
  const [, other] = await call('/api/v1/auth/register', { name: 'testcat', password: 'secret123' });
  assert.equal((await call('/api/v1/friends/request', { name: 'constructor' }, other.token))[0], 404);
  const [created, account] = await call('/api/v1/auth/register', credentials);
  assert.equal(created, 201);
  assert.equal((await call('/api/v1/auth/register', credentials))[0], 409);
  assert.equal((await call('/api/v1/auth/login', credentials))[0], 200);
  assert.equal((await call('/api/v1/players/constructor'))[1].name, 'constructor');
  assert.equal((await call('/api/v1/friends/request', { name: 'constructor' }, other.token))[0], 200);
  assert.equal((await call('/api/v1/friends/accept', { name: 'testcat' }, account.token))[0], 200);
  assert.equal((await call('/api/v1/friends', null, other.token))[1].friends[0].name, 'constructor');
});
