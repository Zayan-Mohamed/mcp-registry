#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const glob = require("glob");
const Ajv = require("ajv");

const schema = require("../schema/claude_config_schema.json");
const ajv = new Ajv();
const validate = ajv.compile(schema);

function findMarkdownFiles() {
  return glob.sync("**/*.md", { ignore: ["node_modules/**", ".git/**"] });
}

function extractJsonCodeBlocks(content) {
  const blocks = [];
  const fenceRegex = /```json\n([\s\S]*?)\n```/g;
  let m;
  while ((m = fenceRegex.exec(content)) !== null) {
    blocks.push(m[1]);
  }
  return blocks;
}

let hadError = false;

// Validate JSON blocks inside Markdown files
const files = findMarkdownFiles();
for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  const blocks = extractJsonCodeBlocks(content);
  for (const block of blocks) {
    try {
      const parsed = JSON.parse(block);
      const ok = validate(parsed);
      if (!ok) {
        console.error(`Schema validation failed in ${file}:`, validate.errors);
        hadError = true;
      }
      // Additional checks
      if (parsed.command === "npx") {
        if (!Array.isArray(parsed.args) || !parsed.args.includes("-y")) {
          console.error(
            `Installation args must include '-y' for non-interactive installs in ${file}`,
          );
          hadError = true;
        }
      }
      if (parsed.env) {
        for (const [k, v] of Object.entries(parsed.env)) {
          if (typeof v !== "string") {
            console.error(`Env variable ${k} must be a string in ${file}`);
            hadError = true;
          }
          // Prefer placeholder notation ${VAR}
          if (!/\$\{?[A-Z0-9_]+\}?/.test(v)) {
            console.warn(
              `Env value for ${k} in ${file} does not look like a placeholder (e.g., ${"${VAR_NAME}"}). Use env vars instead of hardcoding.`,
            );
          }
        }
      }
    } catch (err) {
      console.error(`JSON parse error in ${file}: ${err.message}`);
      hadError = true;
    }
  }
}

// Also validate standalone config JSON files under configs/
const configFiles = glob.sync("configs/**/*.json", {
  ignore: ["node_modules/**", ".git/**"],
});
for (const cf of configFiles) {
  try {
    const raw = fs.readFileSync(cf, "utf8");
    const parsed = JSON.parse(raw);
    const ok = validate(parsed);
    if (!ok) {
      console.error(`Schema validation failed in ${cf}:`, validate.errors);
      hadError = true;
    }
    if (parsed.command === "npx") {
      if (!Array.isArray(parsed.args) || !parsed.args.includes("-y")) {
        console.error(
          `Installation args must include '-y' for non-interactive installs in ${cf}`,
        );
        hadError = true;
      }
    }
    if (parsed.env) {
      for (const [k, v] of Object.entries(parsed.env)) {
        if (typeof v !== "string") {
          console.error(`Env variable ${k} must be a string in ${cf}`);
          hadError = true;
        }
        if (!/\$\{?[A-Z0-9_]+\}?/.test(v)) {
          console.warn(
            `Env value for ${k} in ${cf} does not look like a placeholder (e.g., ${"${VAR_NAME}"}). Use env vars instead of hardcoding.`,
          );
        }
      }
    }
  } catch (err) {
    console.error(`JSON parse error in ${cf}: ${err.message}`);
    hadError = true;
  }
}

if (hadError) {
  console.error("\nValidation failed. Fix errors above.");
  process.exit(2);
} else {
  console.log("All JSON snippets validated successfully.");
  process.exit(0);
}
