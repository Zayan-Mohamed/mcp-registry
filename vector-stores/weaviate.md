### Weaviate

**Category:** Vector Stores

**Summary:** Modular vector search engine that integrates vector indexing with metadata filtering and plugins.

![Compatibility](https://img.shields.io/badge/Compatibility-Cloud%2FLocal-blue)

---

## Quick-Start

| Compatibility      | Install                                        | Run                                                 | Notes                                     |
| ------------------ | ---------------------------------------------- | --------------------------------------------------- | ----------------------------------------- |
| Docker, Kubernetes | `docker pull semitechnologies/weaviate:latest` | `docker run -p 8080:8080 semitechnologies/weaviate` | Supports multiple vectorizers and modules |

## Security Profile

| Scope   |   Risk | Mitigation                               |
| ------- | -----: | ---------------------------------------- |
| Network |   High | Use TLS and strong access controls       |
| Modules | Medium | Review 3rd-party modules before enabling |

## Configuration Example

```json
{
  "command": "docker",
  "args": ["run", "-p", "8080:8080", "semitechnologies/weaviate:latest"],
  "env": {
    "WEAVIATE_API_KEY": "${WEAVIATE_API_KEY}"
  }
}
```

## Notes

- Suggested category: Vector Stores — good for schema-driven object storage with vectors.
- Security rating: High for exposed endpoints.

_Last updated: 2026-01-28_
