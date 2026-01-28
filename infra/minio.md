### MinIO

**Category:** Infrastructure / Object Storage

**Summary:** Self-hosted S3-compatible object storage for local-first and on-prem workloads.

![Compatibility](https://img.shields.io/badge/Compatibility-Cloud%2FLocal-blue)

---

## Quick-Start

| Compatibility  | Install                   | Run                                                | Notes                                                    |
| -------------- | ------------------------- | -------------------------------------------------- | -------------------------------------------------------- |
| Docker, Binary | `docker pull minio/minio` | `docker run -p 9000:9000 minio/minio server /data` | Use `MINIO_ROOT_USER` and `MINIO_ROOT_PASSWORD` env vars |

## Security Profile

| Scope   |   Risk | Mitigation                                  |
| ------- | -----: | ------------------------------------------- |
| Network | Medium | Use TLS and IAM-like policies, rotate creds |
| Storage | Medium | Encrypt volumes and use lifecycle policies  |

## Configuration Example

```json
{
  "command": "docker",
  "args": ["run", "-p", "9000:9000", "minio/minio", "server", "/data"],
  "env": {
    "MINIO_ROOT_USER": "${MINIO_ROOT_USER}",
    "MINIO_ROOT_PASSWORD": "${MINIO_ROOT_PASSWORD}"
  }
}
```

## Notes

- Suggested category: Infrastructure — replace S3 for local and testing scenarios.
- Security rating: Medium.

_Last updated: 2026-01-28_
