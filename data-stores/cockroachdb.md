### CockroachDB

**Category:** Data Stores

**Summary:** Distributed SQL database with strong consistency and multi-region features.

![Compatibility](https://img.shields.io/badge/Compatibility-Cloud%2FLocal-blue)

---

## Quick-Start

| Compatibility | Install                                    | Run                                               | Notes                                                    |
| ------------- | ------------------------------------------ | ------------------------------------------------- | -------------------------------------------------------- |
| Docker, Cloud | `docker pull cockroachdb/cockroach:latest` | `docker run -p 26257:26257 cockroachdb/cockroach` | Good for geo-distributed metadata and strong consistency |

## Security Profile

| Scope   |   Risk | Mitigation                                     |
| ------- | -----: | ---------------------------------------------- |
| Network |   High | Use TLS and node certificates, restrict access |
| Storage | Medium | Use backup and encryption strategies           |

## Configuration Example

```json
{
  "command": "docker",
  "args": ["run", "-p", "26257:26257", "cockroachdb/cockroach:latest"],
  "env": {}
}
```

## Notes

- Suggested category: Data Stores — strong for distributed metadata and fault-tolerance.
- Security rating: High.

_Last updated: 2026-01-28_
