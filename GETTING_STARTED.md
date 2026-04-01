# strict-env v1.0.0 - Build & Publish Checklist

## 🎯 What You Have

**Version 1.0.0 is complete with:**

✅ Core validation library (`src/index.ts`)
✅ CLI tooling (`bin/strict-env.js`)
✅ Comprehensive README
✅ MIT License
✅ TypeScript configuration
✅ NPM package configuration
✅ Publishing guide

---

## 📦 Pre-Publishing Steps

### 1. Install Dependencies

```bash
npm install
```

This installs:
- `dotenv` (loads .env files)
- `typescript` (for compilation)
- `@types/node` (type definitions)

### 2. Build the Package

```bash
npm run build
```

Creates `dist/` folder with compiled files.

### 3. Test Locally

```bash
# Install globally for testing
npm install -g .

# Test the CLI
strict-env help
```

### 4. Create Example Schema

```bash
cp env.schema.json.example env.schema.json
```

---

## 🚀 Publishing to npm

### Step 1: Setup npm Account

```bash
# Create account at https://www.npmjs.com/signup
# Verify email
# Enable 2FA (recommended)
```

### Step 2: Login

```bash
npm login
```

Enter:
- Username
- Password
- One-time password (if 2FA enabled)

Verify:
```bash
npm whoami
```

### Step 3: Update package.json

Replace these values:

```json
{
  "author": "Your Name <your.email@example.com>",
  "repository": {
    "type": "git",
    "url": "https://github.com/yourusername/strict-env"
  },
  "bugs": {
    "url": "https://github.com/yourusername/strict-env/issues"
  },
  "homepage": "https://github.com/yourusername/strict-env#readme"
}
```

### Step 4: Publish

```bash
npm publish
```

**Note:** If `strict-env` name is taken, use scoped package:

```json
{
  "name": "@yourusername/strict-env",
  "publishConfig": {
    "access": "public"
  }
}
```

Then publish:
```bash
npm publish
```

### Step 5: Verify

Visit: https://www.npmjs.com/package/strict-env

Or test install:
```bash
npm install strict-env
```

---

## 📈 Post-Publishing

### 1. Announce Release

- Tweet/X about it
- Post on Reddit (r/node, r/javascript)
- Share on Dev.to
- Submit to Hacker News

### 2. Create GitHub Release

```bash
git tag v1.0.0
git push origin main --tags
```

Then on GitHub, go to Releases → New Release and add:
- Tag: `v1.0.0`
- Title: `Release v1.0.0 - Initial Release`
- Copy key features from README

### 3. Monitor Downloads

Track downloads at:
https://www.npmjs.com/package/strict-env?activeTab=stat

---

## 🔄 Future Updates

### Patch Release (bug fix: v1.0.0 → v1.0.1)

```bash
# Make changes, then:
npm run build
npm version patch
npm publish
git push origin main --tags
```

### Minor Release (new feature: v1.0.0 → v1.1.0)

```bash
npm run build
npm version minor
npm publish
git push origin main --tags
```

### Major Release (breaking change: v1.0.0 → v2.0.0)

```bash
npm run build
npm version major
npm publish
git push origin main --tags
```

---

## 🆘 If Something Goes Wrong

### Can't login

```bash
npm logout
npm login
```

### Package name taken

Use scoped package name in `package.json`:
```json
{
  "name": "@yourusername/strict-env"
}
```

### Build issues

```bash
rm -rf dist/ node_modules/
npm install
npm run build
```

### Check what will publish

```bash
npm pack --dry-run
```

---

## 💾 Key Files

| File | Purpose |
|------|---------|
| `package.json` | Package metadata & config |
| `src/index.ts` | Core validation logic |
| `bin/strict-env.js` | CLI commands |
| `README.md` | User documentation |
| `NPM_PUBLISHING_GUIDE.md` | Detailed publishing steps |
| `LICENSE` | MIT license |
| `.npmignore` | Exclude files from npm |

---

## ✅ Quick Command Reference

```bash
# Setup
npm install

# Development
npm run dev          # watch mode
npm run build        # compile

# Local testing
npm install -g .     # install globally
strict-env help      # test CLI

# Publishing
npm login            # authenticate
npm publish          # publish v1.0.0

# Future updates
npm version patch    # v1.0.1
npm version minor    # v1.1.0
npm version major    # v2.0.0
npm publish          # publish update
```

---

## 🎉 You're Ready!

Your `strict-env` package is production-ready for publishing. Follow the **Publishing to npm** section above and you'll have it live in minutes!

**Questions?** See `NPM_PUBLISHING_GUIDE.md` for detailed troubleshooting and best practices.

