const { test } = require('node:test');
const assert = require('node:assert/strict');
const http = require('http');
const { handler } = require('./server');

function makeServer() {
  return new Promise((resolve) => {
    const s = http.createServer(handler);
    s.listen(0, () => resolve(s));
  });
}

function get(port) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:${port}`, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
    }).on('error', reject);
  });
}

test('responds with 200', async () => {
  const s = await makeServer();
  const { status } = await get(s.address().port);
  assert.equal(status, 200);
  s.close();
});

test('content-type is application/json', async () => {
  const s = await makeServer();
  const { headers } = await get(s.address().port);
  assert.equal(headers['content-type'], 'application/json');
  s.close();
});

test('body has status ok', async () => {
  const s = await makeServer();
  const { body } = await get(s.address().port);
  const json = JSON.parse(body);
  assert.equal(json.status, 'ok');
  s.close();
});

test('body has correct message', async () => {
  const s = await makeServer();
  const { body } = await get(s.address().port);
  const json = JSON.parse(body);
  assert.equal(json.message, 'Backend is running');
  s.close();
});
