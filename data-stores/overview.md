### Data Stores — Overview

**Purpose:** Category for databases and durable storage used by MCP systems for metadata, vector stores, and analytics.

**Key use-cases:** metadata storage, backups, analytics, and durable vector/embedding storage.

**Quick picks:**

| Tool        | Strengths              | Notes                                           |
| ----------- | ---------------------- | ----------------------------------------------- |
| Postgres    | Reliable relational DB | Great for metadata and consistent schemas       |
| CockroachDB | Distributed SQL        | Multi-region and resilience                     |
| DuckDB      | Local analytics        | Fast for embedded analytics and ETL             |
| ClickHouse  | Analytics              | Best for high-query-volume analytical workloads |

## Quick-Start

- Choose a data store that fits operational and consistency needs. For local analytics use `pip install duckdb`; for production metadata use Postgres or CockroachDB with TLS and managed backups.

## Security Profile

| Scope   |   Risk | Mitigation                                                    |
| ------- | -----: | ------------------------------------------------------------- |
| Network |   High | Use private networks, TLS connections and rotated credentials |
| Storage | Medium | Enforce encryption at rest and regular backups                |

**Security & ops:** Enforce strong access controls, use backups and encryption, apply resource planning for large datasets.

_Last updated: 2026-01-28_
