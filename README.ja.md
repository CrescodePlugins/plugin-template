# Crescodeのプラグイン

[English](README.md)

プログラムの設計図を描くアプリ [Crescode](https://github.com/H0td0gd0g/crescode) のプラグイン集です。フォルダをコピーして、自分のプラグインを作るお手本にもなります。

| プラグイン | できること | ダウンロード |
|---|---|---|
| [影響範囲](impact) | 関数を変えたときに、影響を受ける関数を表示する | [impact.zip](https://github.com/H0td0gd0g/crescode-plugins/releases/latest/download/impact.zip) |
| [次にやる関数](next-functions) | 呼び出し先がすべて完了していて、今すぐ着手できる関数に印を付ける | [next-functions.zip](https://github.com/H0td0gd0g/crescode-plugins/releases/latest/download/next-functions.zip) |
| [Pythonのひな形](skeleton-python) | 設計図から、空の関数が入ったPythonファイルを作る | [skeleton-python.zip](https://github.com/H0td0gd0g/crescode-plugins/releases/latest/download/skeleton-python.zip) |

Crescodeの右上の「…」→「プラグイン」→「ファイルから追加」で、ZIPを展開せずに選びます。

## 影響範囲

![sign_tokenを直接、または間接に呼び出す関数が右の欄に並んだ画面](docs/images/ja/impact.png)

## 次にやる関数

![今すぐ着手できる関数が枠で囲まれた画面](docs/images/ja/next-functions.png)

## Pythonのひな形

```python
from __future__ import annotations


def login(email: str) -> bool:
    """Signs a user in."""
    # Calls: find_user (app.py)
    raise NotImplementedError
```

## 自分で作る

プラグインは1つのフォルダです。中身は `plugin.json`、`main.js`、文言の `ja.json` と `en.json` です。いちばん短い `impact` をコピーするのがおすすめです。
詳しくは[プラグインの作り方](docs/making-plugins.ja.md)にあります。

## ライセンス

Copyright 2026 H0td0gd0g。[Apache License 2.0](LICENSE) で公開しています。
