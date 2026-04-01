import * as dotenv from "dotenv";
import * as fs from "fs";
import * as path from "path";

dotenv.config();

// ============================================================================
// Types
// ============================================================================

export interface ValidatorConfig {
  type?: "string" | "number" | "boolean";
  optional?: boolean;
  default?: string | number | boolean;
}

export interface StringValidator {
  type: "string";
  optional?: boolean;
  default?: string;
}

export interface NumberValidator {
  type: "number";
  optional?: boolean;
  default?: number;
}

export interface BooleanValidator {
  type: "boolean";
  optional?: boolean;
  default?: boolean;
}

export type Validator =
  | StringValidator
  | NumberValidator
  | BooleanValidator
  | ValidatorConfig;

export type EnvSchema = Record<string, Validator>;

// ============================================================================
// Validators
// ============================================================================

export function str(config?: { optional?: boolean; default?: string }): StringValidator {
  return {
    type: "string",
    optional: config?.optional ?? false,
    default: config?.default,
  };
}

export function num(config?: { optional?: boolean; default?: number }): NumberValidator {
  return {
    type: "number",
    optional: config?.optional ?? false,
    default: config?.default,
  };
}

export function bool(config?: { optional?: boolean; default?: boolean }): BooleanValidator {
  return {
    type: "boolean",
    optional: config?.optional ?? false,
    default: config?.default,
  };
}

// ============================================================================
// Core Validation
// ============================================================================

interface ValidationError {
  key: string;
  message: string;
}

class EnvValidationError extends Error {
  constructor(errors: ValidationError[]) {
    const formatted = errors
      .map((err) => `  - ${err.key}: ${err.message}`)
      .join("\n");

    super(`Environment Validation Failed:\n\n${formatted}`);
    this.name = "EnvValidationError";
  }
}

export function defineEnv<T extends EnvSchema>(
  schema: T
): Record<keyof T, string | number | boolean> {
  const result: any = {};
  const errors: ValidationError[] = [];

  for (const key in schema) {
    const config = schema[key];
    const value = process.env[key];

    // Handle missing values
    if (value === undefined) {
      if (config.default !== undefined) {
        result[key] = config.default;
        continue;
      }

      if (!config.optional) {
        errors.push({
          key,
          message: "Required variable is missing",
        });
      } else {
        result[key] = "";
      }
      continue;
    }

    // Validate and convert based on type
    try {
      if (config.type === "number") {
        const num = Number(value);
        if (isNaN(num)) {
          errors.push({
            key,
            message: `Expected number, got "${value}"`,
          });
        } else {
          result[key] = num;
        }
      } else if (config.type === "boolean") {
        const bool = value === "true" || value === "1" || value === "yes";
        result[key] = bool;
      } else {
        result[key] = value;
      }
    } catch (err: any) {
      errors.push({
        key,
        message: err.message,
      });
    }
  }

  if (errors.length > 0) {
    console.error(
      "\n❌ " + new EnvValidationError(errors).message + "\n"
    );
    process.exit(1);
  }

  return result;
}

// ============================================================================
// Utilities for CLI
// ============================================================================

export function getEnvSchema(
  schemaPath: string
): EnvSchema {
  try {
    const resolved = path.resolve(process.cwd(), schemaPath);
    // Dynamic require for the schema file
    const module = require(resolved);
    const env = module.env || module.default;

    if (!env) {
      throw new Error(
        "No env export found. Make sure to export defineEnv result."
      );
    }

    // Try to extract schema from a schema file
    const schemaFile = schemaPath.replace(/\.(js|ts)$/, ".schema.json");
    if (fs.existsSync(schemaFile)) {
      return JSON.parse(fs.readFileSync(schemaFile, "utf-8"));
    }

    return {};
  } catch (err: any) {
    console.error(`Failed to load schema: ${err.message}`);
    process.exit(1);
  }
}

export function generateEnvExample(schema: EnvSchema): string {
  let content = "# Environment Variables\n";
  content += "# Copy this file to .env and fill in the values\n\n";

  for (const key in schema) {
    const config = schema[key];
    const optional = config.optional ? " (optional)" : "";
    const typeInfo = config.type ? ` - ${config.type}` : "";
    content += `# ${key}${typeInfo}${optional}\n`;
    content += `${key}=\n\n`;
  }

  return content;
}

export function syncEnvFiles(schema: EnvSchema, envPath: string = ".env") {
  const examplePath = envPath.replace(/\.env$/, ".env.example");

  // Generate .env.example content
  const exampleContent = generateEnvExample(schema);

  // Write .env.example
  fs.writeFileSync(examplePath, exampleContent, "utf-8");
  console.log(`✅ Generated ${examplePath}`);

  // Create .env if it doesn't exist
  if (!fs.existsSync(envPath)) {
    fs.writeFileSync(envPath, "# Local environment variables\n", "utf-8");
    console.log(`✅ Created ${envPath}`);
  }
}

export function validateEnvFile(schema: EnvSchema): {
  valid: boolean;
  errors: ValidationError[];
} {
  const errors: ValidationError[] = [];

  for (const key in schema) {
    const config = schema[key];
    const value = process.env[key];

    if (value === undefined) {
      if (!config.optional && config.default === undefined) {
        errors.push({
          key,
          message: "Required variable is missing",
        });
      }
      continue;
    }

    if (config.type === "number" && isNaN(Number(value))) {
      errors.push({
        key,
        message: `Expected number, got "${value}"`,
      });
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// ============================================================================
// Vite Support (Re-export from vite module)
// ============================================================================
// For Vite projects, use:
// import { defineViteEnv, viteStr, viteNum, viteBool } from "strict-env/vite"

export default defineEnv;
