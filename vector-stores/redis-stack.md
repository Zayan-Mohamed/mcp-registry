### Redis Stack (Vector)

**Category:** Vector Stores

**Summary:** Redis with vector similarity (Redis Stack) offers fast in-memory vector search and secondary indexes.

![Compatibility](https://img.shields.io/badge/Compatibility-Cloud%2FLocal-blue)

---

## Quick-Start

| Compatibility | Install                                | Run                                                | Notes                                 |
| ------------- | -------------------------------------- | -------------------------------------------------- | ------------------------------------- |
| Docker, Cloud | `docker pull redis/redis-stack:latest` | `docker run -p 6379:6379 redis/redis-stack:latest` | Use Redis ACLs and TLS for production |

## Security Profile

| Scope   |   Risk | Mitigation                                            |
| ------- | -----: | ----------------------------------------------------- |
| Memory  | Medium | Limit dataset size per instance, monitor memory usage |
| Network |   High | Use TLS and ACLs, restrict access to trusted hosts    |

## Configuration Example

```json
{
  "command": "docker",
  "args": ["run", "-p", "6379:6379", "redis/redis-stack:latest"],
  "env": {
    "REDIS_PASSWORD": "${REDIS_PASSWORD}"
  }
}
```

## Notes

- Suggested category: Vector Stores — good for low-latency use-cases.
- Security rating: High if unauthenticated.

_Last updated: 2026-01-28_
