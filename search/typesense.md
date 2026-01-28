### Typesense

**Category:** Search / Indexing

**Summary:** Lightweight, typo-tolerant search engine optimized for instant search experiences and simplicity.

![Compatibility](https://img.shields.io/badge/Compatibility-Cloud%2FLocal-blue)

---

## Quick-Start

| Compatibility | Install                                  | Run                                                  | Notes                                    |
| ------------- | ---------------------------------------- | ---------------------------------------------------- | ---------------------------------------- |
| Docker, Cloud | `docker pull typesense/typesense:latest` | `docker run -p 8108:8108 typesense/typesense:latest` | Use `TYPESENSE_API_KEY` env var for auth |

## Security Profile

| Scope   | Risk | Mitigation                             |
| ------- | ---: | -------------------------------------- |
| Network | High | Use API keys and restrict access by IP |

## Configuration Example

```json
{
  "command": "docker",
  "args": ["run", "-p", "8108:8108", "typesense/typesense:latest"],
  "env": {
    "TYPESENSE_API_KEY": "${TYPESENSE_API_KEY}"
  }
}
```

## Notes

- Suggested category: Search / Indexing — great for instant search UIs and small-medium datasets.
- Security rating: High when exposed.

_Last updated: 2026-01-28_
