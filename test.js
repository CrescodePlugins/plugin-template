// Runs without Crescode: node --test
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const { loadPlugin, makeDesign, makeFunction } = require('./testing.js');

test('points out functions without a purpose', () => {
  const plugin = loadPlugin(__dirname);
  const input = { design: makeDesign(['a', makeFunction('b', { role: 'Saves.' })]), language: 'en', project: { name: 'Test' } };
  assert.deepEqual(plugin.marks['no-purpose'](input), ['a']);
  assert.deepEqual(plugin.panel(input, 'a'), [{ value: 'Write what this function is for.' }]);
  assert.deepEqual(plugin.panel(input, 'b'), []);
});

// Crescode refuses a ZIP that breaks these rules.
test('texts, plugin.json and main.js fit together', () => {
  const json = (name) => JSON.parse(readFileSync(join(__dirname, name), 'utf8'));
  const [ja, en, manifest] = [json('ja.json'), json('en.json'), json('plugin.json')];
  assert.match(manifest.id, /^[a-z0-9][a-z0-9-]{0,49}$/);
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
  assert.deepEqual(Object.keys(ja).sort(), Object.keys(en).sort());
  for (const key of ['name', 'description']) assert.ok(en[key], key);
  const plugin = loadPlugin(__dirname);
  for (const kind of ['views', 'marks', 'exports', 'commands']) {
    for (const item of manifest[kind] ?? []) {
      assert.ok(en[item.label], item.label);
      assert.equal(typeof plugin[kind]?.[item.id], 'function', `${kind}.${item.id}`);
    }
  }
  if (manifest.panel) assert.equal(typeof plugin.panel, 'function');
});
