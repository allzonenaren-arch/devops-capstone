const test = require('node:test');
const assert = require('node:assert');
const app = require('../server');

test('health check returns UP', async () => {
  const server = app.listen(0);
  const res = await fetch(`http://localhost:${server.address().port}/health`);
  assert.strictEqual((await res.json()).status, 'UP');
  server.close();
});
