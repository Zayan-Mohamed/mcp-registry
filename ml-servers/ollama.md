### Ollama

**Category:** ML Servers

**Summary:** Local LLM hosting platform for running models locally with a production-like API surface.

![Compatibility](https://img.shields.io/badge/Compatibility-Local-blue)

---

## Quick-Start

| Compatibility | Install               | Run            | Notes                                           |
| ------------- | --------------------- | -------------- | ----------------------------------------------- |
| macOS, Linux  | `brew install ollama` | `ollama start` | Check model compatibility and disk requirements |

## Security Profile

| Scope      |   Risk | Mitigation                                                      |
| ---------- | -----: | --------------------------------------------------------------- |
| Filesystem | Medium | Model files are large: run with limited volumes and permissions |
| Network    | Medium | Bind to localhost or reverse proxy with auth                    |

## Configuration Example

```json
{
  "command": "brew",
  "args": ["install", "ollama"],
  "env": {}
}
```

## Notes

- Suggested category: ML Servers — good for local model serving with minimal infra.
- Security rating: Medium.

_Last updated: 2026-01-28_
