### Pinecone

**Category:** Vector Stores

**Summary:** Hosted vector database for production-grade similarity search and embeddings storage.

![Compatibility](https://img.shields.io/badge/Compatibility-Cloud-blue)

---

## Quick-Start

| Compatibility | Install                  | Run           | Notes                           |
| ------------- | ------------------------ | ------------- | ------------------------------- |
| Cloud         | `npm i -g @pinecone/cli` | `pinecone up` | Uses `PINECONE_API_KEY` env var |

## Security Profile

| Scope   |   Risk | Mitigation                                            |
| ------- | -----: | ----------------------------------------------------- |
| Network |   High | Use private networking and rotate API keys frequently |
| Storage | Medium | Encrypt data at rest and enforce RBAC                 |

## Configuration Example

```json
{
  "command": "npx",
  "args": ["@pinecone/cli", "install", "-y"],
  "env": {
    "PINECONE_API_KEY": "${PINECONE_API_KEY}"
  }
}
```

## Notes

- Suggested category: Vector Stores — managed service; recommend cloud-only deployment.
- Security rating: High — hosts user vectors and requires careful key management.

_Last updated: 2026-01-28_
