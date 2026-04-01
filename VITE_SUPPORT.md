# 🌐 Vite Support - What's New in v1.1.0

strict-env now supports **Vite environments** for React, Vue, Svelte and other frontend frameworks!

---

## 📦 What's New

### Version 1.1.0 Additions

✅ **Vite validator module** (`src/vite.ts`)
✅ **Vite-specific validators** (`viteStr`, `viteNum`, `viteBool`)
✅ **React + Vite examples**
✅ **Vue + Vite examples**
✅ **Vite config examples**
✅ **Sub-export for tree-shaking** (`strict-env/vite`)

---

## 🚀 Quick Start with Vite

### Installation

```bash
npm install strict-env
```

### React + Vite

```typescript
// src/env.ts
import { defineViteEnv, viteStr, viteBool } from "strict-env/vite";

export const env = defineViteEnv({
  VITE_PUBLIC_API_URL: viteStr(),
  VITE_PUBLIC_DEBUG: viteBool({ optional: true }),
});

// src/App.tsx
import { env } from "./env";

function App() {
  return <div>API: {env.VITE_PUBLIC_API_URL}</div>;
}
```

### Vue + Vite

```typescript
// src/env.ts
import { defineViteEnv, viteStr } from "strict-env/vite";

export const env = defineViteEnv({
  VITE_PUBLIC_API_URL: viteStr(),
});

// src/App.vue
<script setup>
import { env } from "./env";
</script>

<template>
  <div>API: {{ env.VITE_PUBLIC_API_URL }}</div>
</template>
```

---

## 🔑 How Vite Environment Variables Work

### Key Differences from Node.js

| Feature | Node.js | Vite |
|---------|---------|------|
| **API** | `process.env` | `import.meta.env` |
| **When Loaded** | Runtime | Build-time |
| **Public Prefix** | Optional | Required: `VITE_PUBLIC_*` |
| **Security** | Server-side only | Exposed in bundle (be careful!) |

### Naming Convention

```
VITE_PUBLIC_* → Accessible in browser (public)
VITE_*       → Server-only (not bundled)
*            → Not loaded by Vite
```

### Examples

```bash
# ✅ Available in browser
VITE_PUBLIC_API_URL=https://api.example.com
VITE_PUBLIC_APP_VERSION=1.0.0

# ✅ Available on server only
VITE_SECRET_TOKEN=abc123    # NOT bundled
VITE_DB_PASSWORD=xyz789     # NOT bundled

# ❌ Not loaded by Vite
API_URL=https://api.example.com  # Vite won't load this
```

---

## 📂 File Structure for Vite Projects

```
your-vite-project/
├── src/
│   ├── env.ts              ← Define your env with strict-env
│   ├── App.tsx             ← Use env.VITE_PUBLIC_*
│   └── main.tsx
├── vite.config.ts          ← Vite config (optional strict-env)
├── .env                    ← Local (git ignored)
├── .env.development        ← Dev values
├── .env.production         ← Production values
└── package.json
```

---

## ⚙️ Vite Configuration Integration

### Option 1: Simple Import (Recommended)

```typescript
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { defineViteEnv, viteStr } from "strict-env/vite";

// Validate at config time
const env = defineViteEnv({
  VITE_PUBLIC_API_URL: viteStr(),
});

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  // Now you can use env here if needed
});
```

### Option 2: Environment-Specific Config

```typescript
// vite.config.ts
import { defineConfig } from "vite";
import { defineViteEnv, viteStr } from "strict-env/vite";

export default defineConfig(({ command, mode }) => {
  if (mode === "production") {
    const env = defineViteEnv({
      VITE_PUBLIC_API_URL: viteStr(),
    });
  }

  return {
    plugins: [/* ... */],
  };
});
```

---

## 🎯 Environment Files (.env)

### .env.development

```env
# Development values
VITE_PUBLIC_API_URL=http://localhost:3000
VITE_PUBLIC_DEBUG=true
```

### .env.production

```env
# Production values
VITE_PUBLIC_API_URL=https://api.example.com
VITE_PUBLIC_DEBUG=false
```

### .env (or .env.local - git ignored)

```env
# Override any environment
VITE_PUBLIC_API_URL=http://localhost:3000
```

---

## 💻 Using Environment Variables in Components

### React

```typescript
import { env } from "./env";

export function MyComponent() {
  const apiUrl = env.VITE_PUBLIC_API_URL;

  // Fully typed! TypeScript knows it's a string
  return <div>{apiUrl}</div>;
}
```

### Vue 3 (Composition API)

```vue
<script setup>
import { env } from "./env";

const apiUrl = env.VITE_PUBLIC_API_URL;
</script>

<template>
  <div>{{ apiUrl }}</div>
</template>
```

### Svelte

```svelte
<script>
  import { env } from "./env";

  let apiUrl = env.VITE_PUBLIC_API_URL;
</script>

<div>{apiUrl}</div>
```

---

## ⚠️ Important: Never Expose Secrets

❌ **WRONG:** Don't put secrets in `VITE_PUBLIC_*`

```bash
# DON'T DO THIS!
VITE_PUBLIC_API_KEY=sk_live_abc123xyz
VITE_PUBLIC_DB_PASSWORD=super_secret_password
```

✅ **RIGHT:** Server-side only secrets

```bash
# Use VITE_* (no PUBLIC) for server-side only
VITE_API_KEY=sk_live_abc123xyz
VITE_DB_PASSWORD=super_secret_password

# Use these only in server files
import.meta.env.VITE_API_KEY  // undefined in browser
```

---

## 🔄 Validator Reference (Vite)

### defineViteEnv(schema, importMetaEnv?)

```typescript
const env = defineViteEnv({
  VITE_PUBLIC_API_URL: viteStr(),
  VITE_PUBLIC_PORT: viteNum({ default: 5173 }),
  VITE_PUBLIC_DEBUG: viteBool({ optional: true }),
});
```

**Parameters:**
- `schema` - Object with validators
- `importMetaEnv` - Optional, for testing (defaults to `import.meta.env`)

**Returns:** Typed object with validated env vars

---

### viteStr(config?)

String validator for Vite.

```typescript
viteStr()                    // Required
viteStr({ optional: true })  // Optional
viteStr({ default: "foo" }) // With default
```

---

### viteNum(config?)

Number validator, converts at build-time.

```typescript
viteNum()                   // Required
viteNum({ optional: true }) // Optional
viteNum({ default: 5173 })  // With default
```

---

### viteBool(config?)

Boolean validator. Accepts `"true"`, `"1"`, `"yes"`.

```typescript
viteBool()                   // Required
viteBool({ optional: true }) // Optional
viteBool({ default: false }) // With default
```

---

## 📋 Examples in Project

Look at these files for working examples:

- `vite.config.example.ts` - Vite configuration
- `examples/react-env.ts` - React setup
- `examples/App.tsx` - React component
- `examples/vue-env.ts` - Vue setup
- `examples/App.vue` - Vue component

Copy and adapt to your project!

---

## 🔗 Imports

### For Node.js backends

```typescript
import { defineEnv, str, num, bool } from "strict-env";
```

### For Vite frontends

```typescript
import { defineViteEnv, viteStr, viteNum, viteBool } from "strict-env/vite";
```

---

## 🚨 Common Issues

### Error: "VITE_PUBLIC_* is undefined"

**Cause:** Variable not in `.env` file

**Fix:** Add to `.env` or `.env.{mode}`

```bash
echo "VITE_PUBLIC_API_URL=http://localhost:3000" >> .env
```

### Error: "Expected string, got undefined"

**Cause:** Variable is optional but not provided

**Fix:** Make it truly optional with `optional: true`

```typescript
VITE_PUBLIC_DEBUG: viteBool({ optional: true })
```

### Vite can't find module "strict-env/vite"

**Fix:** Ensure you've run `npm run build` first

```bash
npm run build
npm install strict-env  # reinstall if needed
```

---

## 📚 Next Steps

1. **Update your project:**
   ```bash
   npm install strict-env@^1.1.0
   npm run build
   ```

2. **Create env.ts in your Vite app:**
   ```typescript
   import { defineViteEnv, viteStr } from "strict-env/vite";
   export const env = defineViteEnv({ /* ... */ });
   ```

3. **Add .env files:**
   ```bash
   cp .env.example .env.development
   cp .env.example .env.production
   ```

4. **Use in your components**

---

## 🎉 Summary

v1.1.0 brings **full Vite support** for React, Vue, Svelte and more!

- ✅ Type-safe browser env vars
- ✅ Build-time validation
- ✅ Clear error messages
- ✅ Framework-agnostic
- ✅ Zero runtime overhead

**Happy coding! 🚀**

