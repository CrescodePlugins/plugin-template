// Runs without Crescode: node --test
const assert = require('node:assert/strict');
const test = require('node:test');
const { loadPlugin, makeDesign, makeFunction } = require('../testing.js');

const python = (design) => loadPlugin(__dirname).exports.python({ design, language: 'en', project: { name: 'Test' } });

test('writes a function with its types, purpose and calls', () => {
  const login = makeFunction('login', {
    role: 'Signs a user in.',
    returns: 'bool',
    params: [{ id: 'p', name: 'email', type: 'str', description: '' }],
  });
  const { files, message } = python(makeDesign([login, makeFunction('find_user', { y: 92 })], ['login > find_user']));
  assert.equal(message, undefined);
  assert.equal(files[0].path, 'app.py');
  assert.equal(files[0].content, `from __future__ import annotations


def login(email: str) -> bool:
    """Signs a user in."""
    # Calls: find_user (app.py)
    raise NotImplementedError


def find_user():
    raise NotImplementedError
`);
});

test('leaves out files that are not Python and says so', () => {
  const design = makeDesign(['main']);
  design.files[0].name = 'index.ts';
  assert.deepEqual(python(design).files, []);
  assert.match(python(design).message, /index\.ts/);
});
