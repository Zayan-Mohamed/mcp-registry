### FAISS (Local)

**Category:** Vector Stores

**Summary:** Library for efficient similarity search and clustering, commonly used for local embeddings and research prototypes.

![Compatibility](https://img.shields.io/badge/Compatibility-Local-blue)

---

## Quick-Start

| Compatibility | Install                 | Run                    | Notes                                |
| ------------- | ----------------------- | ---------------------- | ------------------------------------ |
| Linux, macOS  | `pip install faiss-cpu` | Use in-app (no server) | Best for local or embedded use-cases |

## Security Profile

| Scope      | Risk | Mitigation                                 |
| ---------- | ---: | ------------------------------------------ |
| Filesystem |  Low | Manage index files with proper permissions |

## Configuration Example

```json
{
  "command": "pip",
  "args": ["install", "faiss-cpu"],
  "env": {}
}
```

## Notes

- Suggested category: Vector Stores — library (not a server) suitable for local workloads.
- Security rating: Low for network exposure, but watch sensitive dataset indexing.

_Last updated: 2026-01-28_
