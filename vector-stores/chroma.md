### Chroma (Local)

**Category:** Vector Stores

**Summary:** Lightweight, developer-friendly vector DB for local and embedded workflows.

![Compatibility](https://img.shields.io/badge/Compatibility-Local-blue)

---

## Quick-Start

| Compatibility | Install                | Run                   | Notes                               |
| ------------- | ---------------------- | --------------------- | ----------------------------------- |
| Local, Python | `pip install chromadb` | Use via Python client | Ideal for local apps and prototypes |

## Security Profile

| Scope      | Risk | Mitigation                                           |
| ---------- | ---: | ---------------------------------------------------- |
| Filesystem |  Low | Keep DB files private and use filesystem permissions |

## Configuration Example

```json
{
  "command": "pip",
  "args": ["install", "chromadb"],
  "env": {}
}
```

## Notes

- Suggested category: Vector Stores — best for small-medium local workloads.
- Security rating: Low to Medium depending on exposure.

_Last updated: 2026-01-28_
