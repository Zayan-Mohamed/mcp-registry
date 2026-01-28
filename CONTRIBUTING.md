# Contributing to MCP Registry

Follow these steps to add or update entries:

- Read `INSTRUCTIONS.md` and use `TEMPLATE.md` for formatting.
- Add your server Markdown file under the appropriate category folder.
- Update `README.md` master list with the new entry.
- Run validations locally before opening a PR:
  - `npm install`
  - `npm run validate` (validates JSON snippets and configs)
  - `npm run check-md` (ensures required markdown sections are present)
  - `npm test` (runs both checks)

Docs contribution & preview:

- Install docs dependencies: `python -m pip install -r requirements.txt`.
- Preview locally: `mkdocs serve` (runs at http://127.0.0.1:8000).
- The repository contains a MkDocs site config (`mkdocs.yml`) and docs in `/docs` that get published to GitHub Pages via `.github/workflows/deploy_mkdocs.yml`.

CI details:

- A GitHub Actions workflow (`.github/workflows/validate.yml`) runs project validations; docs are validated and deployed by `.github/workflows/deploy_mkdocs.yml`.

Thanks for contributing! Please avoid hardcoding secrets — use `env` placeholders (e.g., `${'${API_KEY}'}`).
