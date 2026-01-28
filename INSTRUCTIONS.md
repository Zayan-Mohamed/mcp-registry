# MCP Registry — Entry Instructions

This file explains how to add or update server entries in the MCP Registry.

## Required file structure

- Entries are organized into category folders (e.g., `knowledge-retrieval/`, `vector-stores/`, `ml-servers/`).
- Each server entry should be a single Markdown file following the `TEMPLATE.md` blueprint.

## Template rules (strict)

1. Headings:
   - Use H3 (`###`) for the server name inside category files.
   - Use H2 (`##`) for top-level sections in each server file.

2. Metadata block (front-matter style YAML at top is allowed but not required). At minimum include:
   - `name` (string)
   - `category` (string)
   - `summary` (one-line summary)
   - `language` (e.g., Go, Node, Python)
   - `security_rating` (High / Medium / Low suggested)

3. Quick-Start Table: Include a table with `Compatibility`, `Install`, `Run`, `Notes` columns.

4. Security Profiles: Provide a table listing `Scope` (Network / Filesystem / External APIs), `Risk` (High/Med/Low), and `Mitigation`.

5. Configuration Snippets:
   - Use fenced code-blocks with language `json` for `claude_desktop_config.json` style snippets.
   - JSON must be syntactically valid. Use arrays for `args` (e.g., `["-y"]`).
   - For Node-based servers, use:
     {
     "command": "npx",
     "args": ["package-name", "install", "-y"],
     "env": {"API_KEY": "${ENV_VAR_NAME}"}
     }
   - Always prefer `env` variables over hardcoding secrets.

6. Badges: Use the standard compatibility badge format. Example:
   `![Claude Desktop](https://img.shields.io/badge/Claude-Supported-green)`

7. Category Suggestion: If the server overlaps multiple categories, recommend a primary category and a short justification.

8. Go servers:
   - Include `go install` example or a downloadable binary link.

9. ML/DB servers:
   - Note required resources (RAM, GPU, disk) and recommend `venv` or `conda` for Python.

10. Math/Algorithm Explanations:
    - Use LaTeX inside fenced Markdown for formulas.

---

Follow these rules strictly to maintain consistency and discoverability.
