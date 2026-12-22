// Checks every plugin folder against the rules Crescode applies when a plugin is added.
const assert = require('node:assert/strict');
const { existsSync, readFileSync, readdirSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const { loadPlugin } = require('./testing.js');

for (const id of readdirSync(__dirname).filter((name) => existsSync(join(__dirname, name, 'plugin.json')))) {
  test(`${id}: texts, plugin.json and main.js fit together`, () => {
    const json = (name) => JSON.parse(readFileSync(join(__dirname, id, name), 'utf8'));
    const [ja, en, manifest] = [json('ja.json'), json('en.json'), json('plugin.json')];
    assert.equal(manifest.id, id, 'the folder has the same name as the id');
    assert.match(id, /^[a-z0-9][a-z0-9-]{0,49}$/);
    assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
    assert.deepEqual(Object.keys(ja).sort(), Object.keys(en).sort());

    const plugin = loadPlugin(join(__dirname, id));
    for (const key of ['name', 'description']) assert.ok(en[key], key);
    for (const kind of ['marks', 'exports', 'commands']) {
      for (const item of manifest[kind] ?? []) {
        assert.ok(en[item.label], item.label);
        assert.equal(typeof plugin[kind]?.[item.id], 'function', `${kind}.${item.id}`);
      }
    }
    if (manifest.panel) assert.equal(typeof plugin.panel, 'function');
  });
}
