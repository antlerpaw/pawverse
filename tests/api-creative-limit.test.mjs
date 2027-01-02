import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer, createStore } from '../api/server.mjs';

test('creative island data limit uses serialized UTF-8 bytes', async t => {
  const store = createStore(null);
  const server = createServer({ store });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => { server.closeAllConnections(); server.close(); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const post = (path, body, token) => fetch(base + path, {
    method: 'POST', headers: { 'content-type': 'application/json', ...(token && { authorization: `Bearer ${token}` }) },
    body: JSON.stringify(body),
  });
  const registration = await post('/api/v1/auth/register', { name: 'testcat', password: 'test-password' });
  assert.equal(registration.status, 201);
  const { token } = await registration.json();

  // JSON string quotes count toward the serialized data limit.
  const atLimit = 'x'.repeat(199_998);
  let response = await post('/api/v1/creative', { title: 'Test', data: atLimit }, token);
  assert.equal(response.status, 201);
  const { code } = await response.json();
  assert.equal(store.db.creative[code].data, atLimit);

  for (const data of ['x'.repeat(199_999), '🐾'.repeat(50_000)]) {
    response = await post('/api/v1/creative', { title: 'Test', data }, token);
    assert.equal(response.status, 413);
    assert.equal((await response.json()).error, 'island too big (200KB)');
    assert.equal(Object.keys(store.db.creative).length, 1);
  }
});
