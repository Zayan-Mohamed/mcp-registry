### LocalStack

**Category:** Infrastructure / Testing

**Summary:** Local AWS cloud stack emulator for testing MCP integrations that target AWS services (S3, SQS, SNS, Lambda, etc.).

![Compatibility](https://img.shields.io/badge/Compatibility-Local-blue)

---

## Quick-Start

| Compatibility  | Install                  | Run                                                      | Notes                                                              |
| -------------- | ------------------------ | -------------------------------------------------------- | ------------------------------------------------------------------ |
| Docker, Python | `pip install localstack` | `localstack start` or `docker run localstack/localstack` | Use for isolated integration testing; avoid using it in production |

## Security Profile

| Scope   |   Risk | Mitigation                                             |
| ------- | -----: | ------------------------------------------------------ |
| Network | Medium | Run on local network, avoid exposing services publicly |

## Configuration Example

```json
{
  "command": "docker",
  "args": ["run", "-p", "4566:4566", "localstack/localstack"],
  "env": {
    "SERVICES": "${LOCALSTACK_SERVICES}"
  }
}
```

## Notes

- Suggested category: Infrastructure — ideal for CI/integration testing of cloud-dependent MCP servers.
- Security rating: Low when isolated; treat with caution if network-exposed.

_Last updated: 2026-01-28_
