# ✨ strict-env v1.1.0 - Vite Support Added

## 🎉 What's New

**strict-env now supports Vite environments!** Your package now works seamlessly with:

- ✅ **React + Vite**
- ✅ **Vue + Vite**
- ✅ **Svelte + Vite**
- ✅ **Any Vite-powered frontend**
- ✅ Plus all existing Node.js/Express/NestJS support

---

## 📦 What Was Added (v1.0.0 → v1.1.0)

### New Files

| File | Purpose |
|------|---------|
| `src/vite.ts` | Vite-specific validators & validation logic |
| `vite.config.example.ts` | Example Vite configuration |
| `examples/react-env.ts` | React setup example |
| `examples/App.tsx` | React component example |
| `examples/vue-env.ts` | Vue setup example |
| `examples/App.vue` | Vue component example |
| `VITE_SUPPORT.md` | Complete Vite documentation |

### Updated Files

| File | Changes |
|------|---------|
| `package.json` | v1.0.0 → v1.1.0, added exports, keywords |
| `README.md` | Added Vite API reference & examples |
| `src/index.ts` | Added Vite export comment |

---

## 🚀 Usage Examples

### React

```typescript
// src/env.ts
import { defineViteEnv, viteStr } from "strict-env/vite";

export const env = defineViteEnv({
  VITE_PUBLIC_API_URL: viteStr(),
});

// src/App.tsx
import { env } from "./env";

function App() {
  return <h1>API: {env.VITE_PUBLIC_API_URL}</h1>;
}
```

### Vue

```typescript
// src/env.ts
import { defineViteEnv, viteStr } from "strict-env/vite";

export const env = defineViteEnv({
  VITE_PUBLIC_API_URL: viteStr(),
});

// App.vue
<script setup>
import { env } from "./env";
</script>

<template>
  <h1>API: {{ env.VITE_PUBLIC_API_URL }}</h1>
</template>
```

---

## 📊 Version Comparison

### v1.0.0 (Node.js Only)
```
✅ Express
✅ NestJS
✅ Fastify
✅ Next.js (server-side)
❌ React
❌ Vue
❌ Svelte
```

### v1.1.0 (Full Stack)
```
✅ Express
✅ NestJS
✅ Fastify
✅ Next.js (server-side)
✅ React + Vite
✅ Vue + Vite
✅ Svelte + Vite
```

---

## 🔑 Key Differences: Node.js vs Vite

| Feature | Node.js | Vite |
|---------|---------|------|
| **Import** | `from "strict-env"` | `from "strict-env/vite"` |
| **API** | `defineEnv()` | `defineViteEnv()` |
| **Environment** | `process.env` | `import.meta.env` |
| **Load Time** | Runtime | Build-time |
| **Public Vars** | Optional `NEXT_PUBLIC_*` | Required `VITE_PUBLIC_*` |
| **Validators** | `str, num, bool` | `viteStr, viteNum, viteBool` |

---

## 📁 Complete File Structure

```
strict-env/
├── src/
│   ├── index.ts                 # Node.js validators
│   └── vite.ts                  # NEW: Vite validators
│
├── bin/
│   └── strict-env.js            # CLI tool
│
├── examples/                    # NEW: Examples folder
│   ├── react-env.ts            # React setup
│   ├── App.tsx                 # React component
│   ├── vue-env.ts              # Vue setup
│   └── App.vue                 # Vue component
│
├── README.md                    # Updated with Vite
├── VITE_SUPPORT.md             # NEW: Vite guide
├── vite.config.example.ts      # NEW: Vite config example
├── package.json                # Updated to v1.1.0
├── tsconfig.json
├── LICENSE
└── ... (other files)
```

---

## 🎯 How to Update Your Project

### Step 1: Rebuild

```bash
npm install
npm run build
```

This compiles `src/vite.ts` to `dist/vite.js` and `dist/vite.d.ts`

### Step 2: Update package.json (only if publishing)

Already done! Just commit the changes.

### Step 3: Use in Your Vite Project

```bash
npm install strict-env@^1.1.0
```

Then in your Vite app:

```typescript
import { defineViteEnv, viteStr } from "strict-env/vite";
```

---

## 🔄 API Reference

### Node.js (v1.0.0 - v1.1.0)

```typescript
import { defineEnv, str, num, bool } from "strict-env";

const env = defineEnv({
  DATABASE_URL: str(),
  PORT: num(),
  DEBUG: bool(),
});
```

### Vite (NEW in v1.1.0)

```typescript
import { defineViteEnv, viteStr, viteNum, viteBool } from "strict-env/vite";

const env = defineViteEnv({
  VITE_PUBLIC_API_URL: viteStr(),
  VITE_PUBLIC_PORT: viteNum(),
  VITE_PUBLIC_DEBUG: viteBool(),
});
```

---

## 📚 Documentation

| Document | Content |
|----------|---------|
| `README.md` | Main docs with all APIs |
| `VITE_SUPPORT.md` | **NEW:** Vite-specific guide |
| `START_HERE.md` | Quick start (updated) |
| `GETTING_STARTED.md` | Build & publish guide |
| `NPM_PUBLISHING_GUIDE.md` | Publishing steps |
| `PROJECT_SUMMARY.md` | Architecture overview |

**Read VITE_SUPPORT.md for complete Vite documentation!**

---

## ✅ Testing Vite Support

### 1. Build

```bash
npm run build
```

Verify `dist/vite.js` and `dist/vite.d.ts` exist.

### 2. Test Import

```bash
node -e "const v = require('./dist/vite.js'); console.log(Object.keys(v));"
```

Should show: `defineViteEnv`, `viteStr`, `viteNum`, `viteBool`

### 3. Create React Project

```bash
npm create vite@latest test-app -- --template react-ts
cd test-app
npm install ../strict-env  # local install
```

Then create `src/env.ts`:

```typescript
import { defineViteEnv, viteStr } from "strict-env/vite";

export const env = defineViteEnv({
  VITE_PUBLIC_API_URL: viteStr({ default: "http://localhost:3000" }),
});
```

Use in `src/App.tsx`:

```typescript
import { env } from "./env";

function App() {
  return <div>{env.VITE_PUBLIC_API_URL}</div>;
}
```

Run: `npm run dev` ✅

---

## 🚀 Publishing v1.1.0

### Ready to Ship?

Follow these steps to publish v1.1.0 to npm:

```bash
# 1. Verify build
npm run build

# 2. Check contents
npm pack --dry-run

# 3. Login to npm
npm login

# 4. Publish
npm publish

# 5. Verify on npm
npm view strict-env
```

**Full guide:** See `NPM_PUBLISHING_GUIDE.md`

---

## 🎯 Next Steps

Choose your path:

### 🏃 Quick: Publish v1.1.0
→ Follow `NPM_PUBLISHING_GUIDE.md`

### 🧪 Test First: Try Vite Examples
→ See `examples/` folder

### 📖 Learn More: Read Vite Docs
→ See `VITE_SUPPORT.md`

---

## 📊 Version Timeline

```
v1.0.0 (Initial Release)
    ├─ Node.js validators
    ├─ CLI tooling
    └─ Backend frameworks
    
v1.1.0 (Vite Support - NOW!)
    ├─ Vite validators
    ├─ React + Vue examples
    ├─ Frontend framework support
    └─ Build-time validation
    
v1.2.0 (Future Ideas)
    ├─ Zod integration
    ├─ Auto-type generation
    └─ VSCode extension

v2.0.0 (Major Overhaul)
    ├─ Schema file support
    ├─ Multi-environment sync
    └─ Breaking changes
```

---

## 🎉 Summary

You now have a **full-stack environment validator**:

- ✅ Works on **Node.js backends** (Express, NestJS, Fastify)
- ✅ Works on **Vite frontends** (React, Vue, Svelte)
- ✅ Type-safe validation everywhere
- ✅ CLI tooling for servers
- ✅ Zero runtime overhead on frontend
- ✅ Comprehensive documentation

**Ready to publish!** 🚀

Next: Run `npm run build` and follow `NPM_PUBLISHING_GUIDE.md`

