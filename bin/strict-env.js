#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

// Color codes for terminal output
const colors = {
  reset: "\x1b[0m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[36m",
};

// ============================================================================
// Utilities
// ============================================================================

function loadSchemaFile() {
  const schemaFile = path.join(process.cwd(), "env.schema.json");

  if (!fs.existsSync(schemaFile)) {
    console.error(
      `${colors.red}❌ Error: env.schema.json not found${colors.reset}`
    );
    console.error(
      `${colors.yellow}💡 Create env.schema.json in your project root${colors.reset}`
    );
    process.exit(1);
  }

  try {
    return JSON.parse(fs.readFileSync(schemaFile, "utf-8"));
  } catch (err) {
    console.error(`${colors.red}❌ Failed to parse env.schema.json${colors.reset}`);
    process.exit(1);
  }
}

// ============================================================================
// Commands
// ============================================================================

function checkCommand() {
  const schema = loadSchemaFile();
  const errors = [];
  const warnings = [];

  for (const key in schema) {
    const config = schema[key];
    const value = process.env[key];

    if (value === undefined) {
      if (!config.optional && config.default === undefined) {
        errors.push(`${key} (required)`);
      }
      continue;
    }

    if (config.type === "number" && isNaN(Number(value))) {
      errors.push(`${key} (expected number, got "${value}")`);
    }
  }

  console.log(`\n${colors.blue}Environment Check Report${colors.reset}\n`);

  if (errors.length > 0) {
    console.log(`${colors.red}❌ Missing or invalid variables:${colors.reset}`);
    errors.forEach((e) => console.log(`   - ${e}`));
  } else {
    console.log(`${colors.green}✅ All required variables are valid${colors.reset}`);
  }

  console.log("");

  process.exit(errors.length > 0 ? 1 : 0);
}

function generateCommand() {
  const schema = loadSchemaFile();
  let content = "# Environment Variables\n";
  content += "# Copy this file to .env and fill in the values\n\n";

  for (const key in schema) {
    const config = schema[key];
    const optional = config.optional ? " (optional)" : "";
    const typeInfo = config.type ? ` - ${config.type}` : "";
    const defaultInfo = config.default !== undefined ? ` - default: ${config.default}` : "";

    content += `# ${key}${typeInfo}${optional}${defaultInfo}\n`;
    content += `${key}=\n\n`;
  }

  const examplePath = path.join(process.cwd(), ".env.example");
  fs.writeFileSync(examplePath, content, "utf-8");

  console.log(
    `\n${colors.green}✅ Generated .env.example${colors.reset}\n`
  );
}

function syncCommand() {
  const schema = loadSchemaFile();
  const envPath = path.join(process.cwd(), ".env");
  const examplePath = path.join(process.cwd(), ".env.example");

  // Generate .env.example
  let exampleContent = "# Environment Variables\n";
  exampleContent += "# Copy this file to .env and fill in the values\n\n";

  for (const key in schema) {
    const config = schema[key];
    const optional = config.optional ? " (optional)" : "";
    const typeInfo = config.type ? ` - ${config.type}` : "";

    exampleContent += `# ${key}${typeInfo}${optional}\n`;
    exampleContent += `${key}=\n\n`;
  }

  fs.writeFileSync(examplePath, exampleContent, "utf-8");
  console.log(`${colors.green}✅ Synced .env.example${colors.reset}`);

  // Create .env if missing
  if (!fs.existsSync(envPath)) {
    fs.writeFileSync(
      envPath,
      "# Local environment variables\n# Add your values here\n",
      "utf-8"
    );
    console.log(`${colors.green}✅ Created .env${colors.reset}`);
  }

  console.log("");
}

// ============================================================================
// Main CLI
// ============================================================================

const command = process.argv[2];

switch (command) {
  case "check":
    checkCommand();
    break;
  case "generate":
    generateCommand();
    break;
  case "sync":
    syncCommand();
    break;
  default:
    console.log(`
${colors.blue}strict-env CLI${colors.reset}

${colors.green}Commands:${colors.reset}
  check       Validate environment variables
  generate    Generate .env.example
  sync        Sync .env and .env.example

${colors.yellow}Usage:${colors.reset}
  npx strict-env check
  npx strict-env generate
  npx strict-env sync
`);
    break;
}
