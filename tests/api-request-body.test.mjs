import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createServer, createStore } from '../api/server.mjs';

async function listen() {
  const server = createServer({ store: createStore(null) });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return { server, base: `http://127.0.0.1:${server.address().port}` };
}

function chunkedPost(port, chunks) {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: '127.0.0.1', port, path: '/api/v1/auth/login', method: 'POST', headers: { 'content-type': 'application/json' } }, res => {
      let body = '';
      res.setEncoding('utf8'); res.on('data', part => body += part);
      res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(body) }));
    });
    req.on('error', reject);
    for (const chunk of chunks) req.write(chunk);
    req.end();
  });
}

test('API request bodies reject malformed and non-object JSON consistently', async t => {
  const { server, base } = await listen();
  t.after(() => { server.closeAllConnections(); server.close(); });
  for (const raw of ['{', 'null', '[]', '"text"', '42']) {
    const response = await fetch(`${base}/api/v1/auth/login`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: raw,
    });
    assert.equal(response.status, 400, raw);
    assert.match((await response.json()).error, /bad json|must be an object/);
  }
});

test('API request body limit is measured in bytes and oversized chunked bodies get 413', async t => {
  const { server, base } = await listen();
  t.after(() => { server.closeAllConnections(); server.close(); });

  const tooLarge = await chunkedPost(server.address().port, [Buffer.alloc(300_000, 0x20), Buffer.alloc(212_001, 0x20)]);
  assert.equal(tooLarge.status, 413);
  assert.equal(tooLarge.body.error, 'request body too large');

  const byteSized = await fetch(`${base}/api/v1/auth/login`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'x', password: 'x', padding: '🐾'.repeat(130_000) }),
  });
  assert.equal(byteSized.status, 413, 'UTF-8 bytes, not JS character count, determine the limit');
});
