### Elasticsearch

**Category:** Search / Indexing

**Summary:** Distributed search and analytics engine suitable for full-text and vector hybrid search.

![Compatibility](https://img.shields.io/badge/Compatibility-Cloud%2FLocal-blue)

---

## Quick-Start

| Compatibility | Install                                                           | Run                                                                           | Notes                                           |
| ------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------- |
| Docker, Cloud | `docker pull docker.elastic.co/elasticsearch/elasticsearch:8.8.0` | `docker run -e "discovery.type=single-node" -p 9200:9200 elasticsearch:8.8.0` | Use X-Pack security, TLS and auth in production |

## Security Profile

| Scope   |   Risk | Mitigation                                |
| ------- | -----: | ----------------------------------------- |
| Network |   High | Secure with TLS, auth, and limit exposure |
| Plugins | Medium | Audit plugins and review access levels    |

## Configuration Example

```json
{
  "command": "docker",
  "args": [
    "run",
    "-e",
    "discovery.type=single-node",
    "-p",
    "9200:9200",
    "docker.elastic.co/elasticsearch/elasticsearch:8.8.0"
  ],
  "env": {
    "ELASTIC_PASSWORD": "${ELASTIC_PASSWORD}"
  }
}
```

## Notes

- Suggested category: Search / Indexing — powerful hybrid search when configured securely.
- Security rating: High for public access.

_Last updated: 2026-01-28_
