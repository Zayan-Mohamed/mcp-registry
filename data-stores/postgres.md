### PostgreSQL

**Category:** Data Stores

**Summary:** Robust relational database widely used as a backing store for MCP tooling and metadata.

![Compatibility](https://img.shields.io/badge/Compatibility-Cloud%2FLocal-blue)

---

## Quick-Start

| Compatibility | Install                       | Run                                                                                 | Notes                                              |
| ------------- | ----------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------- |
| Docker, Cloud | `docker pull postgres:latest` | `docker run -e POSTGRES_PASSWORD=${POSTGRES_PASSWORD} -p 5432:5432 postgres:latest` | Use managed Postgres for production where possible |

## Security Profile

| Scope   |   Risk | Mitigation                                                  |
| ------- | -----: | ----------------------------------------------------------- |
| Network |   High | Use private networks, SSL connections and rotated passwords |
| Storage | Medium | Backups and encryption at rest                              |

## Configuration Example

```json
{
  "command": "docker",
  "args": [
    "run",
    "-e",
    "POSTGRES_PASSWORD=${POSTGRES_PASSWORD}",
    "-p",
    "5432:5432",
    "postgres:latest"
  ],
  "env": {
    "POSTGRES_PASSWORD": "${POSTGRES_PASSWORD}"
  }
}
```

## Notes

- Suggested category: Data Stores — use for metadata, user data, and schema-driven tooling.
- Security rating: High for public-facing deployments.

_Last updated: 2026-01-28_
