# Crescode plugins

[日本語](README.ja.md)

Plugins for [Crescode](https://github.com/H0td0gd0g/crescode), an app for drawing program designs. They are also examples: copy a folder and start your own.

| Plugin | What it does | Download |
|---|---|---|
| [Impact](impact) | Shows which functions are affected when you change one | [impact.zip](https://github.com/H0td0gd0g/crescode-plugins/releases/latest/download/impact.zip) |
| [Next functions](next-functions) | Marks functions you can start now, because everything they call is done | [next-functions.zip](https://github.com/H0td0gd0g/crescode-plugins/releases/latest/download/next-functions.zip) |
| [Python skeleton](skeleton-python) | Creates Python files with empty functions from the design | [skeleton-python.zip](https://github.com/H0td0gd0g/crescode-plugins/releases/latest/download/skeleton-python.zip) |

To add one, open "…" at the top right of Crescode, choose Plugins, then Add from file, and pick the ZIP as it is.

## Impact

![The panel lists the functions that call sign_token directly and indirectly](docs/images/en/impact.png)

## Next functions

![Functions that can be started now have a frame around them](docs/images/en/next-functions.png)

## Python skeleton

```python
from __future__ import annotations


def login(email: str) -> bool:
    """Signs a user in."""
    # Calls: find_user (app.py)
    raise NotImplementedError
```

## Make your own

Each plugin is one folder: `plugin.json`, `main.js`, and its texts in `en.json` and `ja.json`. The shortest one to copy is `impact`.
See [Make a plugin](docs/making-plugins.md).

## License

Copyright 2026 H0td0gd0g. Released under the [Apache License 2.0](LICENSE).
