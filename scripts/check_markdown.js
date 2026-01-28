#!/usr/bin/env node

const fs = require("fs");
const glob = require("glob");

const files = glob.sync("**/*.md", {
  ignore: [
    "node_modules/**",
    ".git/**",
    "README.md",
    "INSTRUCTIONS.md",
    "TEMPLATE.md",
  ],
});
let hadError = false;
for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  if (
    file.startsWith("knowledge-retrieval/") ||
    file.startsWith("vector-stores/") ||
    file.startsWith("data-stores/") ||
    file.startsWith("ml-servers/")
  ) {
    if (!/## Quick-Start/.test(content)) {
      console.error(`${file}: Missing '## Quick-Start' section.`);
      hadError = true;
    }
    if (!/## Security Profile/.test(content)) {
      console.error(`${file}: Missing '## Security Profile' section.`);
      hadError = true;
    }
  }
}

if (hadError) {
  console.error("\nMarkdown checks failed.");
  process.exit(2);
} else {
  console.log("Markdown checks passed.");
  process.exit(0);
}
