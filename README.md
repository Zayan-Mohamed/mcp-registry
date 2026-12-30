# Essential MCP Server Registry

A curated discovery engine for Model Context Protocol (MCP) servers: installation guides, security profiles and configuration snippets.

- [INSTRUCTIONS](./INSTRUCTIONS.md)
- [TEMPLATE](./TEMPLATE.md)
- [DOCS](https://Zayan-Mohamed.github.io/mcp-registry)

![Registry Status](https://img.shields.io/badge/Registry-Healthy-green)

## Master List

### Knowledge Retrieval

- [Overview](./knowledge-retrieval/overview.md) — Summary and recommendations for retrieval tools.
- [Claude Desktop](./knowledge-retrieval/claude-desktop.md) — Local-first connector for semantic search.
- [Cursor](./knowledge-retrieval/cursor.md) — Streaming retrieval & developer UI.
- [Altworthy](./knowledge-retrieval/altworthy.md) — Compare software alternatives by ownership, price and license with dated sources.

### Vector Stores

- [Overview](./vector-stores/overview.md) — Summary and guidance for vector databases.
- [Pinecone](./vector-stores/pinecone.md) — Managed vector DB.
- [Qdrant](./vector-stores/qdrant.md) — Open-source vector database for production.
- [Milvus](./vector-stores/milvus.md) — Scalable vector store for large datasets.
- [Weaviate](./vector-stores/weaviate.md) — Schema-driven vector search engine.
- [Chroma](./vector-stores/chroma.md) — Lightweight embedded vector DB.
- [FAISS](./vector-stores/faiss.md) — Local similarity search library.
- [Redis Stack](./vector-stores/redis-stack.md) — In-memory vector similarity with Redis Stack.

### Data Stores

- [Overview](./data-stores/overview.md) — Guidance for choosing a backing store.
- [DuckDB (Local)](./data-stores/duckdb.md) — Local analytical DB for fast SQL queries.
- [Postgres](./data-stores/postgres.md) — Relational DB for metadata and schemas.
- [CockroachDB](./data-stores/cockroachdb.md) — Distributed SQL for fault tolerance and geo.
- [Supabase](./data-stores/supabase.md) — Hosted Postgres + realtime/auth.
- [ClickHouse](./data-stores/clickhouse.md) — Columnar analytics DB.
- [SQLite](./data-stores/sqlite.md) — Embedded SQL for local-first apps.

### Search / Indexing

- [Overview](./search/overview.md) — Search engine tradeoffs and guidance.
- [Elasticsearch](./search/elasticsearch.md) — Full-text and vector hybrid search engine.
- [Typesense](./search/typesense.md) — Lightweight, instant search engine.
- [Vespa](./search/vespa.md) — Scalable, hybrid serving and ranking engine.

### ML Servers

- [Overview](./ml-servers/overview.md) — Model serving and local inference notes.
- [Jupyter Server](./ml-servers/jupyter.md) — Notebook server for ML prototyping.
- [Ollama](./ml-servers/ollama.md) — Local LLM hosting platform.
- [Llama.cpp](./ml-servers/llama-cpp.md) — Lightweight local LLM inference runtime.
- [TensorFlow Serving](./ml-servers/tensorflow-serving.md) — Production model serving for TF.

### Infrastructure / Testing

- [Overview](./infra/overview.md) — Infrastructure and testing tools overview.
- [LocalStack](./infra/localstack.md) — Local AWS emulator for integration testing.
- [MinIO](./infra/minio.md) — Self-hosted S3-compatible object storage.
- [Kafka](./infra/kafka.md) — Distributed event streaming platform.

### Quick Index

- [Compact Index (quick reference)](./compact_index.md) — Scannable table of entries with install hints.

---

## Contribution Guide

1. Read `INSTRUCTIONS.md` and `TEMPLATE.md` to follow the standard entry format.
2. Add your server under the recommended category and update this master list.
3. Run validations locally before opening a PR:
   - `npm install`
   - `npm run validate` (validates JSON snippets and configs)
   - `npm run check-md` (ensures required markdown sections are present)
   - `npm test` (runs both checks)
4. See `CONTRIBUTING.md` for detailed contribution steps and CI information.

_Last updated: 2026-01-28_
