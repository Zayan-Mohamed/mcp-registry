### TensorFlow Serving

**Category:** ML Servers

**Summary:** Production-ready serving system for TensorFlow models, supports versioning and gRPC/REST APIs.

![Compatibility](https://img.shields.io/badge/Compatibility-Cloud%2FLocal-blue)

---

## Quick-Start

| Compatibility      | Install                                 | Run                                          | Notes                                                 |
| ------------------ | --------------------------------------- | -------------------------------------------- | ----------------------------------------------------- |
| Docker, Kubernetes | `docker pull tensorflow/serving:latest` | `docker run -p 8501:8501 tensorflow/serving` | Use for model deployments with gRPC/REST serving APIs |

## Security Profile

| Scope      |   Risk | Mitigation                                   |
| ---------- | -----: | -------------------------------------------- |
| Network    | Medium | Secure REST/gRPC endpoints with TLS and auth |
| Filesystem | Medium | Limit model store access and permissions     |

## Configuration Example

```json
{
  "command": "docker",
  "args": ["run", "-p", "8501:8501", "tensorflow/serving:latest"],
  "env": {}
}
```

## Notes

- Suggested category: ML Servers — suitable for TensorFlow model lifecycles and production serving.
- Security rating: Medium.

_Last updated: 2026-01-28_
