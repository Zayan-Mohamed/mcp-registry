### Kafka

**Category:** Infrastructure / Streaming

**Summary:** Distributed event streaming platform used for decoupling, change data capture, and streaming pipelines.

![Compatibility](https://img.shields.io/badge/Compatibility-Cloud%2FLocal-blue)

---

## Quick-Start

| Compatibility | Install                                    | Run                                             | Notes                                           |
| ------------- | ------------------------------------------ | ----------------------------------------------- | ----------------------------------------------- |
| Docker, Cloud | `docker pull confluentinc/cp-kafka:latest` | `docker run -p 9092:9092 confluentinc/cp-kafka` | Use for real-time pipelines and CDC integration |

## Security Profile

| Scope   | Risk | Mitigation                                              |
| ------- | ---: | ------------------------------------------------------- |
| Network | High | Use TLS, SASL, and ACLs to restrict producers/consumers |

## Configuration Example

```json
{
  "command": "docker",
  "args": ["run", "-p", "9092:9092", "confluentinc/cp-kafka:latest"],
  "env": {}
}
```

## Notes

- Suggested category: Infrastructure — supports event-driven architectures for MCP systems.
- Security rating: High.

_Last updated: 2026-01-28_
