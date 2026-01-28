### ClickHouse

**Category:** Data Stores

**Summary:** Columnar analytics database optimized for high-throughput analytical queries and time-series data.

![Compatibility](https://img.shields.io/badge/Compatibility-Cloud%2FLocal-blue)

---

## Quick-Start

| Compatibility | Install                                       | Run                                                | Notes                                      |
| ------------- | --------------------------------------------- | -------------------------------------------------- | ------------------------------------------ |
| Docker, Cloud | `docker pull yandex/clickhouse-server:latest` | `docker run -p 8123:8123 yandex/clickhouse-server` | Ideal for analytics and aggregated metrics |

## Security Profile

| Scope   |   Risk | Mitigation                              |
| ------- | -----: | --------------------------------------- |
| Network | Medium | Limit admin API exposure and enable TLS |

## Configuration Example

```json
{
  "command": "docker",
  "args": ["run", "-p", "8123:8123", "yandex/clickhouse-server:latest"],
  "env": {}
}
```

## Notes

- Suggested category: Data Stores — use for analytics workloads and large-scale aggregation.
- Security rating: Medium.

_Last updated: 2026-01-28_
