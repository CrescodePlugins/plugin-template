# プラグインの作り方

[戻る](../README.ja.md) / [English](making-plugins.md)

必要なものはNode.js 20以上とPython 3だけです。ほかのインストールはありません。

1. GitHubの [plugin-template](https://github.com/CrescodePlugins/plugin-template) で「Use this template」を押し、できたリポジトリを手元に取り込む
2. `plugin.json` の `id` を、ほかと重ならない名前に変える（小文字の英数字と `-`）
3. `ja.json` と `en.json` の `name` と `description` を変える
4. `main.js` と `test.js` を書き換える
5. `node --test` で確かめ、`python3 pack.py` でZIPを作る
6. Crescodeの右上の「…」→「プラグイン」→「ファイルから追加」で、`dist` のZIPを選ぶ

直したら、5と6をもう一度行うと更新されます。

## できること

`plugin.json` に書いた機能だけが使えます。`label` は `ja.json` と `en.json` のキーです。

| 機能 | `plugin.json` | 関数が返すもの |
|---|---|---|
| 右パネルに表示 | `"panel": true` | `[{ label, value }]`（`label` は省略可） |
| 箱に印を付ける | `"marks": [{ "id": "x", "label": "key" }]` | 関数の `id` の配列 |
| 開け閉めできる一覧を出す | `"views": [{ "id": "x", "label": "key" }]` | `{ items: [{ id, title, note, fields: [{ key, label }], rows: [{ label, value }] }], message }`（`items` の中で必要なのは `id` と `title` だけ） |
| ファイルを書き出す | `"exports": [{ "id": "x", "label": "key" }]` | `{ files: [{ path, content }], message }`（`message` は省略可） |
| 設計図を変更する | `"commands": [{ "id": "x", "label": "key" }]` と `"permissions": ["edit-design"]` | 新しい `design` |

```js
crescode.register({
  panel: ({ design }, functionId) => [{ label: 'Status', value: design.functions.find((f) => f.id === functionId).status }],
  marks: { x: ({ design }) => design.functions.filter((f) => f.role === '').map((f) => f.id) },
  exports: { x: ({ project }) => ({ files: [{ path: 'hello.txt', content: project.name }] }) },
  commands: { x: ({ design }) => ({ ...design, functions: design.functions.map((f) => ({ ...f, status: 'done' })) }) },
});
```

`async` 関数も使えます。`crescode.t('key')` は、表示中の言語の文を返します。

## 渡されるデータ

```js
{
  values: {},                     // 一覧で入力された値（viewsとexportsだけ）
  language: 'ja',                 // または 'en'
  project: { name: '認証サービス' },
  design: {
    files: [{ id, name, x, y, width, height }],
    functions: [{
      id, fileId, name,
      status,                     // 'todo' | 'in_progress' | 'done' | 'on_hold'
      x, y,                       // ファイルの枠の左上から
      role, returns, notes,
      params: [{ id, name, type, description }],
      apis: [{ id, name }],
      checklist: [{ id, text, done }],
      updatedAt,
    }],
    calls: [{ id, sourceId, targetId }], // sourceId が targetId を呼び出す
  },
}
```

新しい項目の `id` は `crypto.randomUUID()` で作ります。

## 入力された値を保存する

`fields` に書いたものは入力欄になり、入力された文字はCrescodeがプロジェクトごとに保存します。`views` と `exports` では、`values[key]` で受け取れます。
見本は [library-versions](https://github.com/CrescodePlugins/library-versions/blob/main/README.ja.md) です。2026年12月23日以降のCrescodeが必要です。

## 決まり

- 通信、保存、画面の操作はできません。`import` も使えないので、処理は `main.js` にまとめます。
- 5秒を超えると止まります。
- 呼び出しのたびに最初から動くため、前回の値は残りません。

## うまくいかないとき

| 表示 | よくある原因 |
|---|---|
| プラグインのファイルではないか、内容が壊れています | `ja.json` と `en.json` のキーが違う、`label` のキーがない、JSONの書き間違い |
| プラグインでエラーが発生しました | `main.js` のエラー、返す形の間違い。`node --test` で確かめる |
| 時間がかかりすぎたため、中止しました | 互いに呼び出す関数で、処理が終わらなくなっている |
