// Runs without Crescode: node --test
const assert = require('node:assert/strict');
const test = require('node:test');
const { loadPlugin, makeDesign } = require('../testing.js');

const panel = (design, id) => loadPlugin(__dirname).panel({ design, language: 'en', project: { name: 'Test' } }, id);

test('separates direct from indirect callers', () => {
  const design = makeDesign(['a', 'b', 'c', 'other'], ['a > b', 'b > c', 'other > a']);
  assert.deepEqual(panel(design, 'c'), [
    { label: 'Called directly by', value: 'b (app.py)' },
    { label: 'Called indirectly by', value: 'a (app.py)\nother (app.py)' },
  ]);
});

test('says so when nothing calls the function', () => {
  assert.deepEqual(panel(makeDesign(['a', 'b'], ['a > b']), 'a'), [{ value: 'No other function calls this one.' }]);
});

test('ends when functions call each other or themselves', () => {
  const design = makeDesign(['a', 'b'], ['a > b', 'b > a', 'a > a']);
  assert.deepEqual(panel(design, 'a'), [{ label: 'Called directly by', value: 'b (app.py)' }]);
});
