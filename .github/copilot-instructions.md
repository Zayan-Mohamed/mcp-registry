## Project Context

You are assisting a developer in maintaining the **Essential MCP Server Registry**. This repository is a curated, information-rich discovery engine for Model Context Protocol (MCP) servers. The goal is to provide standardized installation guides, security profiles, and configuration snippets for the MCP ecosystem.

## Core Principles

* **Accuracy:** Configuration snippets (JSON) must be syntactically perfect.
* **Security First:** Always emphasize environment variables (`env`) over hardcoding secrets.
* **Standardization:** Every server entry must follow the specific Markdown template defined in `INSTRUCTIONS.md`.
* **Discoverability:** Use clear, capability-based categorization (e.g., "Knowledge Retrieval" instead of just "Search").

## Coding & Content Standards

### 1. MCP Configuration Snippets

When generating or editing configuration blocks for `claude_desktop_config.json`, follow this structure:

* Use `"command": "npx"` for Node-based servers.
* Use `"-y"` in the `args` array to ensure non-interactive installation.
* Always include an `"env"` block if the server requires an API key or token.

### 2. Markdown Formatting

* **Tables:** Use tables for "Security Profiles" and "Quick-Start" details to maintain scannability.
* **Badges:** Use consistent status badges for compatibility (e.g., `![Claude Desktop](https://img.shields.io/badge/Claude-Supported-green)`).
* **Headings:** Use H3 (`###`) for individual server names within category files.

### 3. Documentation Style

* Keep descriptions concise and action-oriented.
* When a user adds a new server, suggest the appropriate category folder based on the server's primary function.
* If a server is written in **Go** (common in the MCP community), ensure the instructions include `go install` or pre-compiled binary paths.

## Specific Task Guidance

### When adding a new server:

1. Check if a folder for its category exists.
2. Suggest a "Security Rating" based on whether the server accesses the internet or the local file system.
3. Cross-reference the `README.md` to ensure the master list is updated with the new entry.

### When debugging configurations:

* Look for missing commas or incorrectly nested JSON objects.
* Verify that `args` are passed as an array of strings, not a single string.

## Technical Stack References

* **Primary Language:** Markdown.
* **Supporting Logic:** Shell scripts, JSON.
* **Keywords:** MCP, Model Context Protocol, JSON-RPC, Claude Desktop, Cursor, Context Window.

## 🧪 Data Science & ML Specialized Guidance

### 1. Technical Depth for ML Servers

When dealing with servers for Jupyter, Postgres, or Pinecone, ensure the documentation highlights:

* **Resource Constraints:** Mention if the server requires significant RAM or specific GPU drivers (e.g., CUDA).
* **Environment Isolation:** Recommend the use of Python virtual environments (`venv` or `conda`) for Python-based MCP servers to avoid dependency conflicts.
* **Schema Definitions:** For database-related servers, always suggest including a "Schema Exploration" tool in the primary tools list.

### 2. Data Privacy Standards

Given the sensitivity of data science workflows:

* **Anonymization:** If a server handles PII (Personally Identifiable Information), suggest adding a disclaimer about data anonymization best practices.
* **Local vs. Cloud:** Clearly distinguish between local-first data tools (like DuckDB) and cloud-based vector stores (like Pinecone).

### 3. Math & Logic Rendering

* Use LaTeX via standard Markdown delimiters for any underlying algorithms or data weighting methods (e.g., explaining how a TF-IDF or Gini Index server calculates its output).
* **Example:** If documenting a search weighting server, ensure the AI suggests:
> This server utilizes the log-frequency weighting formula: 
> $$w_{t,d} = 1 + \log(\text{tf}_{t,d})$$
> 