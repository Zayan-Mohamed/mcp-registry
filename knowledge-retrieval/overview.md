### Knowledge Retrieval — Overview

**Purpose:** Category for tools that extract, index, and retrieve contextual knowledge from documents, web, and databases.

**Key use-cases:** semantic search, document Q&A, chat over documents, retrieval-augmented generation (RAG).

**Quick picks:**

| Tool               | Strengths               | Notes                                  |
| ------------------ | ----------------------- | -------------------------------------- |
| Claude Desktop     | Local-first, easy setup | Good for privacy-sensitive workflows   |
| Cursor             | API & streaming focused | Developer ergonomics for retrieval UIs |
| Haystack / Deepset | RAG pipelines           | Highly customizable pipelines          |

## Quick-Start

- Install a retrieval service (e.g., `npx claude-desktop install -y` or follow the provider's install), configure credentials via env vars, and index a limited set of documents.

## Security Profile

| Scope      |   Risk | Mitigation                                                |
| ---------- | -----: | --------------------------------------------------------- |
| Network    |   High | Restrict endpoints, require API keys and rate limiting    |
| Filesystem | Medium | Limit indexed folders and use a dedicated service account |

**Security & ops:** Prefer indexing only necessary folders, use allowlists, and store credentials in env vars. When exposing retrieval endpoints, add rate limiting and auth.

_Last updated: 2026-01-28_
