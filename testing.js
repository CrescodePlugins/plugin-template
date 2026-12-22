// Helpers for testing a plugin without Crescode. See impact/test.js for how to use them.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

/** Loads main.js from a plugin folder the way Crescode does, and returns what it registered. */
function loadPlugin(folder, language = 'en') {
  const words = JSON.parse(readFileSync(join(folder, `${language}.json`), 'utf8'));
  let plugin;
  const crescode = { register: (value) => (plugin = value), t: (key) => words[key] ?? key };
  new Function('crescode', readFileSync(join(folder, 'main.js'), 'utf8'))(crescode);
  return plugin;
}

/** One function. Its name is also its id. */
function makeFunction(name, changes = {}) {
  return {
    id: name, fileId: 'file', name, status: 'todo', x: 12, y: 48, role: '', returns: '', notes: '',
    params: [], apis: [], checklist: [], updatedAt: '2026-01-01T00:00:00.000Z', ...changes,
  };
}

/** A small design in one file, app.py. "a > b" means that a calls b. */
function makeDesign(functions, arrows = []) {
  return {
    files: [{ id: 'file', name: 'app.py', x: 0, y: 0, width: 232, height: 96 }],
    functions: functions.map((f) => (typeof f === 'string' ? makeFunction(f) : f)),
    calls: arrows.map((arrow) => {
      const [sourceId, targetId] = arrow.split(' > ');
      return { id: arrow, sourceId, targetId };
    }),
  };
}

module.exports = { loadPlugin, makeFunction, makeDesign };
