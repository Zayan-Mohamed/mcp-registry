### Infrastructure — Overview

**Purpose:** Supporting infrastructure for MCP servers: object storage, messaging, and local cloud emulators.

**Key use-cases:** object storage for model artifacts, streaming for pipelines, and local cloud emulation for CI.

**Quick picks:**

| Tool       | Strengths                   | Notes                                   |
| ---------- | --------------------------- | --------------------------------------- |
| MinIO      | S3-compatible local storage | Great for local model/artifact storage  |
| Kafka      | Streaming platform          | Real-time pipelines and CDC             |
| LocalStack | Local AWS emulator          | Integration testing without cloud costs |

**Security & ops:** Harden endpoints with TLS/ACLs, separate staging/test infra from prod, and rotate credentials used by services.

_Last updated: 2026-01-28_
