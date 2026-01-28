### Jupyter Server

**Category:** ML Servers

**Summary:** Notebook server commonly used for development and prototyping ML-based MCP tools.

![Compatibility](https://img.shields.io/badge/Compatibility-Linux%2FmacOS-blue)

---

## Quick-Start

| Compatibility | Install                  | Run           | Notes                                |
| ------------- | ------------------------ | ------------- | ------------------------------------ |
| Linux, macOS  | `pip install jupyterlab` | `jupyter lab` | Use `venv` and avoid running as root |

## Security Profile

| Scope      |   Risk | Mitigation                                                  |
| ---------- | -----: | ----------------------------------------------------------- |
| Network    | Medium | Use token auth, TLS, and bind to localhost when not exposed |
| Filesystem |   High | Don't expose notebooks with credentials or PII              |

## Configuration Example

```json
{
  "command": "npx",
  "args": ["jupyter-server-setup", "install", "-y"],
  "env": {
    "JUPYTER_TOKEN": "${JUPYTER_TOKEN}"
  }
}
```

## Notes

- Suggested category: ML Servers — widely used for model development and data exploration.
- Security rating: High when notebooks are reachable over a network.

_Last updated: 2026-01-28_
