### SQLite

**Category:** Data Stores

**Summary:** Lightweight embedded SQL database for local-first applications and quick prototyping.

![Compatibility](https://img.shields.io/badge/Compatibility-Local-blue)

---

## Quick-Start

| Compatibility | Install                  | Run             | Notes                                   |
| ------------- | ------------------------ | --------------- | --------------------------------------- |
| Local         | `apt install -y sqlite3` | `sqlite3 my.db` | Use for small datasets and local caches |

## Security Profile

| Scope      |   Risk | Mitigation                          |
| ---------- | -----: | ----------------------------------- |
| Filesystem | Medium | Manage file permissions and backups |

## Configuration Example

```json
{
  "command": "apt",
  "args": ["install", "-y", "sqlite3"],
  "env": {}
}
```

## Notes

- Suggested category: Data Stores — local-first; not for concurrent heavy loads.
- Security rating: Low when used locally, higher if shared on networked filesystems.

_Last updated: 2026-01-28_
