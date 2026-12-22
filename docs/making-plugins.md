# Make a plugin

[Back](../README.md) / [日本語](making-plugins.ja.md)

You need Node.js 20 or later and Python 3. There is nothing else to install.

1. On GitHub, press "Use this template" on [plugin-template](https://github.com/CrescodePlugins/plugin-template), and download your new repository
2. Change `id` in `plugin.json` to a name no other plugin uses (lowercase letters, digits and `-`)
3. Change `name` and `description` in `ja.json` and `en.json`
4. Rewrite `main.js` and `test.js`
5. Check it with `node --test`, then make the ZIP with `python3 pack.py`
6. In Crescode, open "…" at the top right, choose Plugins, then Add from file, and pick the ZIP in `dist`

After a change, repeat steps 5 and 6 to update the plugin.

## What a plugin can add

Only what `plugin.json` lists is used. Each `label` is a key in `ja.json` and `en.json`.

| Feature | `plugin.json` | What your function returns |
|---|---|---|
| Rows in the details panel | `"panel": true` | `[{ label, value }]` (`label` is optional) |
| Marks on functions | `"marks": [{ "id": "x", "label": "key" }]` | An array of function `id`s |
| File exports | `"exports": [{ "id": "x", "label": "key" }]` | `{ files: [{ path, content }], message }` (`message` is optional) |
| Changes to the design | `"commands": [{ "id": "x", "label": "key" }]` and `"permissions": ["edit-design"]` | The new `design` |

```js
crescode.register({
  panel: ({ design }, functionId) => [{ label: 'Status', value: design.functions.find((f) => f.id === functionId).status }],
  marks: { x: ({ design }) => design.functions.filter((f) => f.role === '').map((f) => f.id) },
  exports: { x: ({ project }) => ({ files: [{ path: 'hello.txt', content: project.name }] }) },
  commands: { x: ({ design }) => ({ ...design, functions: design.functions.map((f) => ({ ...f, status: 'done' })) }) },
});
```

Functions may be `async`. `crescode.t('key')` returns the text in the current language.

## The input

```js
{
  language: 'en',                 // or 'ja'
  project: { name: 'Auth service' },
  design: {
    files: [{ id, name, x, y, width, height }],
    functions: [{
      id, fileId, name,
      status,                     // 'todo' | 'in_progress' | 'done' | 'on_hold'
      x, y,                       // from the top left of the file's frame
      role, returns, notes,
      params: [{ id, name, type, description }],
      apis: [{ id, name }],
      checklist: [{ id, text, done }],
      updatedAt,
    }],
    calls: [{ id, sourceId, targetId }], // sourceId calls targetId
  },
}
```

Make the `id` of anything new with `crypto.randomUUID()`.

## Limits

- No network, storage or access to the page. `import` does not work either, so keep all code in `main.js`.
- A call is stopped after five seconds.
- The file runs from the start for every call, so values are not kept.

## When it does not work

| Message | Common causes |
|---|---|
| This is not a plugin file, or it is damaged | `ja.json` and `en.json` have different keys, a `label` key is missing, or a JSON typo |
| The plugin had an error | An error in `main.js`, or the wrong return value. Check with `node --test` |
| Stopped because it took too long | An endless loop, often caused by functions that call each other |
