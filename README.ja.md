# Crescodeプラグインのひな形

[English](README.md)

自分の [Crescode](https://github.com/H0td0gd0g/crescode/blob/main/README.ja.md) プラグインを作り始めるための、小さくて動く見本です。上の「Use this template」を押し、[プラグインの作り方](docs/making-plugins.ja.md)に沿って進めてください。

| ファイル | 中身 |
|---|---|
| `plugin.json` | id、版、追加する機能 |
| `main.js` | 処理 |
| `en.json`、`ja.json` | 英語と日本語の文言 |
| `test.js` | Crescodeなしで動くテスト: `node --test` |
| `pack.py` | ZIPを作る: `python3 pack.py` |

ほかの見本: [影響範囲](https://github.com/CrescodePlugins/impact/blob/main/README.ja.md)、[次にやる関数](https://github.com/CrescodePlugins/next-functions/blob/main/README.ja.md)、[Pythonのひな形](https://github.com/CrescodePlugins/skeleton-python/blob/main/README.ja.md)

## ライセンス

[Apache License 2.0](LICENSE)
