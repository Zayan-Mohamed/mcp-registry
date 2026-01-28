### Cursor

**Category:** Knowledge Retrieval

**Summary:** API-first document retrieval and streaming UI for building search and chat experiences on top of data sources.

![Compatibility](https://img.shields.io/badge/Compatibility-Cloud%2FLocal-blue)

---

## Quick-Start

| Compatibility | Install Command                                | Run Command    | Notes                                  |
| ------------- | ---------------------------------------------- | -------------- | -------------------------------------- |
| Cloud, Docker | `curl -sSL https://install.cursor.dev \| bash` | `cursor start` | Use `CURSOR_API_KEY` for secure access |

## Security Profile

| Scope   |   Risk | Mitigation                             |
| ------- | -----: | -------------------------------------- |
| Network |   High | Use API keys and restrict CORS/origins |
| Storage | Medium | Audit indexed sources and limit scopes |

## Configuration Example

```json
{
  "command": "curl",
  "args": ["-sSL", "https://install.cursor.dev", "|", "bash"],
  "env": {
    "CURSOR_API_KEY": "${CURSOR_API_KEY}"
  }
}
```

## Notes

- Suggested category: Knowledge Retrieval — great for fast developer workflows and streaming retrieval.
- Security rating: High when exposed to the internet.

_Last updated: 2026-01-28_
