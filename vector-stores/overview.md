### Vector Stores — Overview

**Purpose:** Databases and libraries optimized for storing and searching dense vectors (embeddings).

**Key use-cases:** similarity search, semantic retrieval, nearest neighbor search at scale.

**Quick picks:**

| Tool     | Strengths                 | Notes                               |
| -------- | ------------------------- | ----------------------------------- |
| Pinecone | Managed, dependable       | Good for production at scale        |
| Qdrant   | Open-source, cloud/local  | Easy to self-host via Docker        |
| Milvus   | Scalable, high throughput | Built for very large collections    |
| Chroma   | Lightweight, embedded     | Great for local apps and prototypes |

## Quick-Start

- Deploy a vector store (Docker or managed), configure security (API keys, TLS), and run a small indexing test with representative embeddings.

## Security Profile

| Scope   |   Risk | Mitigation                                |
| ------- | -----: | ----------------------------------------- |
| Network |   High | Use private networks, allowlists and TLS  |
| Storage | Medium | Encrypt indexes and apply access controls |

**Security & ops:** Use private networking, enforce API keys, and encrypt data at rest. Consider capacity planning (RAM/disk) for large indexes.

_Last updated: 2026-01-28_
