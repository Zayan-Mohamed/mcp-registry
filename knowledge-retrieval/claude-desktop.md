### Claude Desktop

**Category:** Knowledge Retrieval

**Summary:** Local-first connector that enables semantic search against local documents using Claude-compatible APIs.

![Claude Desktop](https://img.shields.io/badge/Claude-Supported-green) ![Compatibility](https://img.shields.io/badge/Compatibility-Linux%2FmacOS-blue)

---

## Quick-Start

| Compatibility | Install                         | Run                        | Notes                         |
| ------------- | ------------------------------- | -------------------------- | ----------------------------- |
| Linux, macOS  | `npx claude-desktop install -y` | `npx claude-desktop start` | Uses `CLAUDE_API_KEY` env var |

## Security Profile

| Scope      |   Risk | Mitigation                                      |
| ---------- | -----: | ----------------------------------------------- |
| Network    | Medium | Restrict outbound calls and configure allowlist |
| Filesystem |    Low | Limit indexed folders and run as separate user  |

## Claude Desktop Configuration

```json
{
  "command": "npx",
  "args": ["claude-desktop", "install", "-y"],
  "env": {
    "CLAUDE_API_KEY": "${CLAUDE_API_KEY}"
  }
}
```

## Installation

1. Install Node 18+.
2. Run `npx claude-desktop install -y`.

## Notes

- Suggested category: Knowledge Retrieval — primary function is semantic search over local documents.
- Security rating: Medium — requires API key and network access to external services.

_Last updated: 2026-01-28_
