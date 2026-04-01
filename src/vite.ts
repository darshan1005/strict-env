/**
 * Vite Environment Validation
 * 
 * Validates environment variables for Vite/React/Vue applications.
 * Uses import.meta.env which is available at build-time.
 * 
 * Usage:
 * // vite.config.ts
 * import { defineViteEnv } from "strict-env/vite";
 * 
 * export const viteEnv = defineViteEnv({
 *   VITE_PUBLIC_API_URL: str(),
 *   VITE_PUBLIC_VERSION: str(),
 * });
 */

export interface ViteValidatorConfig {
  type?: "string" | "number" | "boolean";
  optional?: boolean;
  default?: string | number | boolean;
}

export interface ViteStringValidator {
  type: "string";
  optional?: boolean;
  default?: string;
}

export interface ViteNumberValidator {
  type: "number";
  optional?: boolean;
  default?: number;
}

export interface ViteBooleanValidator {
  type: "boolean";
  optional?: boolean;
  default?: boolean;
}

export type ViteValidator =
  | ViteStringValidator
  | ViteNumberValidator
  | ViteBooleanValidator
  | ViteValidatorConfig;

export type ViteEnvSchema = Record<string, ViteValidator>;

// ============================================================================
// Vite Validators
// ============================================================================

export function viteStr(config?: {
  optional?: boolean;
  default?: string;
}): ViteStringValidator {
  return {
    type: "string",
    optional: config?.optional ?? false,
    default: config?.default,
  };
}

export function viteNum(config?: {
  optional?: boolean;
  default?: number;
}): ViteNumberValidator {
  return {
    type: "number",
    optional: config?.optional ?? false,
    default: config?.default,
  };
}

export function viteBool(config?: {
  optional?: boolean;
  default?: boolean;
}): ViteBooleanValidator {
  return {
    type: "boolean",
    optional: config?.optional ?? false,
    default: config?.default,
  };
}

// ============================================================================
// Vite Environment Validation
// ============================================================================

interface ViteValidationError {
  key: string;
  message: string;
}

class ViteEnvValidationError extends Error {
  constructor(errors: ViteValidationError[]) {
    const formatted = errors
      .map((err) => `  - ${err.key}: ${err.message}`)
      .join("\n");

    super(`Vite Environment Validation Failed:\n\n${formatted}`);
    this.name = "ViteEnvValidationError";
  }
}

/**
 * Validates Vite environment variables using import.meta.env
 * 
 * @example
 * // In your Vite app (React, Vue, Svelte, etc)
 * import { defineViteEnv, viteStr, viteNum } from "strict-env/vite";
 * 
 * export const env = defineViteEnv({
 *   VITE_PUBLIC_API_URL: viteStr(),
 *   VITE_PUBLIC_PORT: viteNum({ default: 3000 }),
 * });
 * 
 * // Use safely with types
 * console.log(env.VITE_PUBLIC_API_URL); // string
 * console.log(env.VITE_PUBLIC_PORT);    // number
 */
export function defineViteEnv<T extends ViteEnvSchema>(
  schema: T,
  importMetaEnv?: Record<string, any>
): Record<keyof T, string | number | boolean> {
  // Use provided import.meta.env or fall back to window for browser
  let envSource: Record<string, any> = importMetaEnv || {};

  if (!importMetaEnv && typeof import.meta !== "undefined") {
    // @ts-ignore - import.meta.env is available in Vite/modern bundlers
    envSource = import.meta.env || {};
  }

  const result: any = {};
  const errors: ViteValidationError[] = [];

  for (const key in schema) {
    const config = schema[key];
    const value = envSource[key];

    // Handle missing values
    if (value === undefined || value === "") {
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
        const bool =
          value === "true" ||
          value === "1" ||
          value === "yes" ||
          value === true;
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
      "\n❌ " + new ViteEnvValidationError(errors).message + "\n"
    );
    throw new ViteEnvValidationError(errors);
  }

  return result;
}

/**
 * Generate .env.development and .env.production templates for Vite
 */
export function generateViteEnvExamples(schema: ViteEnvSchema): {
  development: string;
  production: string;
} {
  let devContent = "# Development Environment Variables\n";
  devContent += "# Used in: npm run dev\n\n";

  let prodContent = "# Production Environment Variables\n";
  prodContent += "# Used in: npm run build\n\n";

  for (const key in schema) {
    const config = schema[key];
    const optional = config.optional ? " (optional)" : "";
    const typeInfo = config.type ? ` - ${config.type}` : "";
    const defaultInfo =
      config.default !== undefined ? ` - default: ${config.default}` : "";

    const comment = `# ${key}${typeInfo}${optional}${defaultInfo}\n`;
    const varLine = `${key}=\n\n`;

    devContent += comment + varLine;
    prodContent += comment + varLine;
  }

  return {
    development: devContent,
    production: prodContent,
  };
}

export default defineViteEnv;
