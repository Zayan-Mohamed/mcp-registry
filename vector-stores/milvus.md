### Milvus

**Category:** Vector Stores

**Summary:** High-performance vector database optimized for large-scale similarity search and analytics.

![Compatibility](https://img.shields.io/badge/Compatibility-Cloud%2FLocal-blue)

---

## Quick-Start

| Compatibility      | Install                              | Run                                         | Notes                                     |
| ------------------ | ------------------------------------ | ------------------------------------------- | ----------------------------------------- |
| Docker, Kubernetes | `docker pull milvusdb/milvus:latest` | `docker run -p 19530:19530 milvusdb/milvus` | Scale with Kubernetes for larger datasets |

## Security Profile

| Scope   |   Risk | Mitigation                                       |
| ------- | -----: | ------------------------------------------------ |
| Network |   High | Use VPCs, TLS, restrict inbound access           |
| Storage | Medium | Encrypt data at rest, snapshot backups regularly |

## Configuration Example

```json
{
  "command": "docker",
  "args": ["run", "-p", "19530:19530", "milvusdb/milvus:latest"],
  "env": {
    "MILVUS_BACKUP_DIR": "${MILVUS_BACKUP_DIR}"
  }
}
```

## Notes

- Suggested category: Vector Stores — designed for scalability and large collections.
- Security rating: High for public deployments.

_Last updated: 2026-01-28_
