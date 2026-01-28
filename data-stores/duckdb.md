### DuckDB (Local)

**Category:** Data Stores

**Summary:** Local analytical DB for fast, embeddable SQL queries on local datasets.

![Compatibility](https://img.shields.io/badge/Compatibility-Linux%2FmacOS-blue)

---

## Quick-Start

| Compatibility | Install              | Run                  | Notes                                     |
| ------------- | -------------------- | -------------------- | ----------------------------------------- |
| Linux, macOS  | `pip install duckdb` | `duckdb mydb.duckdb` | Recommend `venv` or `conda` for isolation |

## Security Profile

| Scope      |   Risk | Mitigation                                                         |
| ---------- | -----: | ------------------------------------------------------------------ |
| Filesystem | Medium | Store DB files on dedicated volumes and use file-level permissions |
| Network    |    Low | Typically local-only; don't expose to public networks              |

## Configuration Example

```json
{
  "command": "npx",
  "args": ["duckdb-cli", "install", "-y"],
  "env": {
    "DUCKDB_HOME": "${DUCKDB_HOME}"
  }
}
```

## Notes

- Suggested category: Data Stores — local-first analytical DB.
- Security rating: Medium — pay attention to file permissions and backups.

_Last updated: 2026-01-28_
