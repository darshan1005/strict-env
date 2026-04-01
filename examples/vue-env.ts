/**
 * Example Vue 3 Setup with Vite + strict-env
 * 
 * Setup:
 * 1. npm create vite@latest my-app -- --template vue
 * 2. npm install strict-env
 * 3. Create src/env.ts with this code
 * 4. Use in components
 */

import { defineViteEnv, viteStr, viteBool } from "strict-env/vite";

// Validate environment variables
export const env = defineViteEnv({
  VITE_PUBLIC_API_URL: viteStr(),
  VITE_PUBLIC_APP_NAME: viteStr({ default: "My Vue App" }),
  VITE_PUBLIC_DEBUG: viteBool({ optional: true }),
});

/*
 * .env.development
 * ================
 * VITE_PUBLIC_API_URL=http://localhost:3000
 * VITE_PUBLIC_APP_NAME=My Dev App
 * VITE_PUBLIC_DEBUG=true
 *
 * .env.production
 * ===============
 * VITE_PUBLIC_API_URL=https://api.example.com
 * VITE_PUBLIC_APP_NAME=My Production App
 * VITE_PUBLIC_DEBUG=false
 */
