### Vespa

**Category:** Search / Indexing

**Summary:** High-performance serving engine for scalable search and real-time ranking, supports hybrid retrieval and model serving.

![Compatibility](https://img.shields.io/badge/Compatibility-Cloud%2FKubernetes-blue)

---

## Quick-Start

| Compatibility      | Install                         | Run                                         | Notes                                              |
| ------------------ | ------------------------------- | ------------------------------------------- | -------------------------------------------------- |
| Docker, Kubernetes | `docker pull vespaengine/vespa` | `docker run -p 8080:8080 vespaengine/vespa` | Suited for complex ranking and production at scale |

## Security Profile

| Scope   | Risk | Mitigation                              |
| ------- | ---: | --------------------------------------- |
| Network | High | Restrict admin endpoints and enable TLS |

## Configuration Example

```json
{
  "command": "docker",
  "args": ["run", "-p", "8080:8080", "vespaengine/vespa"],
  "env": {}
}
```

## Notes

- Suggested category: Search / Indexing — recommended for high-scale, complex ranking systems.
- Security rating: High.

_Last updated: 2026-01-28_
