### ML Servers — Overview

**Purpose:** Servers and runtimes for hosting models, running inference, and managing model lifecycle.

**Key use-cases:** model serving, local inference, model versioning, and batch scoring.

**Quick picks:**

| Tool               | Strengths                   | Notes                                 |
| ------------------ | --------------------------- | ------------------------------------- |
| TensorFlow Serving | Production TF model serving | gRPC/REST, versioning support         |
| Ollama             | Local LLM hosting           | Easy for developer experimentation    |
| Llama.cpp          | Local inference runtime     | Minimal runtime for private inference |

## Quick-Start

- Select an appropriate serving runtime (TF Serving, TorchServe, Ollama), containerize your model, and expose only authenticated endpoints.

## Security Profile

| Scope      |   Risk | Mitigation                                           |
| ---------- | -----: | ---------------------------------------------------- |
| Network    | Medium | Secure with TLS and auth, limit public endpoints     |
| Filesystem | Medium | Restrict model file access and use dedicated volumes |

**Security & ops:** Protect endpoints with auth/TLS, limit model access, and monitor resource usage (GPU/CPU/RAM).

_Last updated: 2026-01-28_
