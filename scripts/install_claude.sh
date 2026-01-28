#!/usr/bin/env bash

set -euo pipefail

# Install Claude Desktop non-interactively using npx
npx claude-desktop install -y

echo "Claude Desktop installed. Set CLAUDE_API_KEY in your environment to use it."