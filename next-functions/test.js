// Runs without Crescode: node --test
const assert = require('node:assert/strict');
const test = require('node:test');
const { loadPlugin, makeDesign, makeFunction } = require('../testing.js');

const input = (design) => ({ design, language: 'en', project: { name: 'Test' } });
const next = (design) => loadPlugin(__dirname).marks.next(input(design));
const panel = (design, id) => loadPlugin(__dirname).panel(input(design), id);

test('marks functions whose calls are all done', () => {
  const design = makeDesign(['a', 'b', makeFunction('c', { status: 'done' })], ['a > b', 'b > c']);
  assert.deepEqual(next(design), ['b']);
  assert.deepEqual(panel(design, 'b'), [{ value: 'You can start this now.' }]);
  assert.deepEqual(panel(design, 'a'), [{ label: 'Finish these first', value: 'b' }]);
  assert.deepEqual(panel(design, 'c'), []);
});

test('functions that call each other do not wait for each other', () => {
  assert.deepEqual(next(makeDesign(['a', 'b'], ['a > b', 'b > a'])), ['a', 'b']);
});
