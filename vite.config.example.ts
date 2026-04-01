// @ts-nocheck
/**
 * Example Vite Configuration with strict-env
 * 
 * This is a REFERENCE EXAMPLE - not required for strict-env itself.
 * Copy this to your Vite project as vite.config.ts
 * 
 * Setup:
 * 1. npm install vite strict-env (in YOUR project, not strict-env)
 * 2. Create .env files:
 *    - .env (git ignored, local values)
 *    - .env.development (for dev mode)
 *    - .env.production (for build mode)
 * 3. Import env in your app with strict validation
 */

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// import vue from "@vitejs/plugin-vue";  // For Vue projects

// ============================================================================
// Environment Validation (Optional but Recommended)
// ============================================================================

import { defineViteEnv, viteStr, viteNum, viteBool } from "strict-env/vite";

// This validates your VITE_* variables at build-time
export const strictEnv = defineViteEnv({
  // Public variables (accessible in browser)
  VITE_PUBLIC_API_URL: viteStr(),
  VITE_PUBLIC_APP_NAME: viteStr({ default: "My App" }),
  VITE_PUBLIC_VERSION: viteStr({ default: "1.0.0" }),
  VITE_PUBLIC_DEBUG: viteBool({ optional: true, default: false }),

  // Optional variables with defaults
  VITE_PUBLIC_PORT: viteNum({ optional: true, default: 5173 }),
});

// ============================================================================
// Vite Configuration
// ============================================================================

export default defineConfig({
  plugins: [
    react(),
    // vue(), // Uncomment for Vue projects
  ],

  // Server configuration
  server: {
    port: 5173,
    strictPort: false,
  },

  // Build configuration
  build: {
    target: "esnext",
    outDir: "dist",
    sourcemap: true,
    // You can use strictEnv values here too
    rollupOptions: {
      output: {
        entryFileNames: `[name]-[hash].js`,
        chunkFileNames: `[name]-[hash].js`,
        assetFileNames: `[name]-[hash].[ext]`,
      },
    },
  },

  // Environment loading
  // Vite automatically loads .env files:
  // - .env              (loaded in all cases)
  // - .env.local        (git ignored)
  // - .env.development  (loaded when dev server runs)
  // - .env.production   (loaded when building)
  // - .env.{mode}.local (git ignored mode-specific)

  // Access in your app with:
  // import.meta.env.VITE_PUBLIC_API_URL
});

// ============================================================================
// Example .env files
// ============================================================================

/*
  .env.development
  ================
  VITE_PUBLIC_API_URL=http://localhost:3000
  VITE_PUBLIC_DEBUG=true

  .env.production
  ===============
  VITE_PUBLIC_API_URL=https://api.example.com
  VITE_PUBLIC_DEBUG=false

  .env (or .env.local - git ignored)
  ===================================
  VITE_PUBLIC_API_URL=http://localhost:3000
  VITE_PUBLIC_DEBUG=true
*/
