const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const readJson = rel => JSON.parse(fs.readFileSync(path.join(__dirname, '..', rel), 'utf8'));

test('plugin.json identifies delulu', () => {
  const p = readJson('.claude-plugin/plugin.json');
  assert.equal(p.name, 'delulu');
  assert.equal(p.version, '0.1.0');
  assert.equal(p.hooks, './hooks/hooks.json');
  assert.match(p.description, /question/i);
});

test('marketplace lists delulu from repo root', () => {
  const m = readJson('.claude-plugin/marketplace.json');
  assert.equal(m.name, 'delulu');
  assert.deepEqual(m.plugins.map(x => [x.name, x.source]), [['delulu', './']]);
});

test('README states the Node.js requirement', () => {
  const readme = fs.readFileSync(path.join(__dirname, '..', 'README.md'), 'utf8');
  assert.match(readme, /Requires Node\.js/);
});
