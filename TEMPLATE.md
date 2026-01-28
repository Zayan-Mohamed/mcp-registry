## ### Server Name (Replace this heading with `### <Server Name>`)

**Category:** Knowledge Retrieval

**Summary:** One-line summary describing main capability.

![Claude Desktop](https://img.shields.io/badge/Claude-Supported-green) ![Compatibility](https://img.shields.io/badge/Compatibility-Linux%2FmacOS-blue)

---

## Quick-Start

| Compatibility | Install               | Run                | Notes                    |
| ------------- | --------------------- | ------------------ | ------------------------ |
| Linux, macOS  | `npm i -g server-cli` | `server-cli start` | Prefer `env` for secrets |

## Security Profile

| Scope      |   Risk | Mitigation                                        |
| ---------- | -----: | ------------------------------------------------- |
| Network    | Medium | Run behind reverse proxy, restrict outbound calls |
| Filesystem |    Low | Run as dedicated user, limited volumes            |

## Claude Desktop Configuration

```json
{
  "command": "npx",
  "args": ["server-package", "install", "-y"],
  "env": {
    "CLAUDE_API_KEY": "${CLAUDE_API_KEY}"
  }
}
```

## Installation

1. Ensure Node 18+ is installed.
2. Run `npx server-package install -y`.

## Notes

- Suggested category: Knowledge Retrieval (primary) — this server focuses on semantic search of local docs.
- Security rating: Medium — it performs outbound searches and requires an API key.

---

_Last updated: YYYY-MM-DD_
