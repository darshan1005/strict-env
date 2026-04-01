# NPM Publishing Guide for strict-env

This guide walks you through publishing **strict-env** v1.0.0 to npm and managing future versions.

---

## 📋 Pre-Publishing Checklist

Before publishing, ensure:

- [ ] Version is set to `1.0.0` in `package.json`
- [ ] All code is built: `npm run build`
- [ ] `dist/` folder has compiled `.js` and `.d.ts` files
- [ ] `README.md` is complete and accurate
- [ ] `LICENSE` file exists
- [ ] `.npmignore` excludes unnecessary files
- [ ] `bin/strict-env.js` is executable
- [ ] All dependencies are in `package.json`
- [ ] Git repository is clean (optional but recommended)

---

## 🚀 Step 1: Create npm Account

### If you don't have an npm account:

1. Visit https://www.npmjs.com/signup
2. Sign up with email/username/password
3. Verify your email
4. Enable Two-Factor Authentication (2FA) for security:
   - Go to Account Settings → Security
   - Enable "Authorization only" 2FA (recommended for publishing)

### If you already have an account:

Skip to Step 2.

---

## 🔑 Step 2: Login to npm

Open your terminal and authenticate:

```bash
npm login
```

When prompted:
- Enter your **npm username**
- Enter your **npm password**
- Enter your **one-time password (OTP)** if 2FA is enabled

You should see:
```
Logged in on https://registry.npmjs.org/ as yourusername
```

Verify with:
```bash
npm whoami
```

---

## ✅ Step 3: Update package.json

Update these fields in `package.json`:

```json
{
  "name": "strict-env",
  "version": "1.0.0",
  "description": "Strict environment variable validation with CLI, type safety, and auto-sync.",
  "author": "Your Name <your.email@example.com>",
  "repository": {
    "type": "git",
    "url": "https://github.com/yourusername/strict-env"
  },
  "bugs": {
    "url": "https://github.com/yourusername/strict-env/issues"
  },
  "homepage": "https://github.com/yourusername/strict-env#readme",
  "keywords": [
    "env",
    "environment",
    "validation",
    "type-safe",
    "dotenv",
    "cli",
    "strict"
  ],
  "license": "MIT"
}
```

**Important:** 
- Package name must be **unique** on npm
- If `strict-env` is taken, use `@yourusername/strict-env` (scoped package)
- For scoped packages, update registry setting:
  ```json
  "publishConfig": {
    "access": "public"
  }
  ```

---

## 🔨 Step 4: Build the Package

Compile TypeScript to JavaScript:

```bash
npm run build
```

Verify the `dist/` folder has:
- `index.js` (compiled code)
- `index.d.ts` (TypeScript types)
- Source maps (optional but helpful)

Check what will be published:

```bash
npm pack --dry-run
```

This shows files that will be included (respects `.npmignore`).

---

## 📦 Step 5: Publish to npm

### For public package (recommended for v1):

```bash
npm publish
```

### For scoped package:

```bash
npm publish --access public
```

You should see:

```
npm notice
npm notice 📦  strict-env@1.0.0
npm notice === Tarball Contents ===
npm notice X.XkB bin/strict-env.js
npm notice X.XkB dist/index.js
npm notice X.XkB dist/index.d.ts
npm notice X.XkB package.json
npm notice X.XkB README.md
npm notice === Tarball Details ===
npm notice name:          strict-env
npm notice version:       1.0.0
npm notice published:     YYYY-MM-DD HH:MM:SS GMT
```

---

## ✨ Step 6: Verify Publication

Confirm it's live on npm:

### Option A: Check npm website

Visit: https://www.npmjs.com/package/strict-env

You should see your package with all details, README, and installation instructions.

### Option B: Install from npm

Test in a new directory:

```bash
mkdir test-strict-env
cd test-strict-env
npm init -y
npm install strict-env
```

Then create `test.js`:

```javascript
const { defineEnv, str, num } = require('strict-env');

// If this runs without error, it's working!
console.log('strict-env installed successfully!');
console.log('Available exports:', Object.keys(require('strict-env')));
```

Run it:

```bash
node test.js
```

Expected output:
```
strict-env installed successfully!
Available exports: [ 'defineEnv', 'str', 'num', 'bool', 'default', ... ]
```

---

## 📢 Step 7: Announce Your Release

Share your package on:

### 1. **GitHub** (if not already public)
```bash
git add .
git commit -m "chore: publish v1.0.0 to npm"
git push origin main
```

Then create a GitHub Release:
- Go to your repo → Releases → New Release
- Tag: `v1.0.0`
- Title: `Release v1.0.0 - Initial Release`
- Description: Copy from README features section

### 2. **Social Media**

Post on Twitter/X:
```
🚀 I just published strict-env v1.0.0 to npm!

Type-safe environment validation with:
✅ CLI tooling (check, generate, sync)
✅ Auto-generate .env.example
✅ Clear error messages
✅ Zero-config setup

npm install strict-env

#nodejs #typescript #npm
```

### 3. **Developer Communities**

- Post on Reddit: [r/node](https://reddit.com/r/node), [r/javascript](https://reddit.com/r/javascript)
- Share on [Dev.to](https://dev.to)
- Post on [Hacker News](https://news.ycombinator.com) Show HN thread

---

## 🔄 Step 8: Managing Future Versions

### Semantic Versioning (SemVer)

Follow `MAJOR.MINOR.PATCH`:

- `MAJOR` (1.0.0 → 2.0.0): Breaking changes
- `MINOR` (1.0.0 → 1.1.0): New features, backward compatible
- `PATCH` (1.0.0 → 1.0.1): Bug fixes

### Update Process for v1.0.1 (patch release)

```bash
# 1. Make your changes and test
npm run build

# 2. Update version
npm version patch
# This automatically:
# - Updates package.json to 1.0.1
# - Creates a git tag
# - Makes a commit

# 3. Publish
npm publish

# 4. Push changes
git push origin main
git push origin --tags
```

### Update Process for v1.1.0 (minor release)

```bash
npm version minor  # 1.0.0 → 1.1.0
npm publish
git push origin main --tags
```

### Update Process for v2.0.0 (major release)

```bash
npm version major  # 1.0.0 → 2.0.0
npm publish
git push origin main --tags
```

---

## 🚨 Troubleshooting Publishing Issues

### Error: "You must be logged in"

```bash
npm login
npm whoami  # verify
```

### Error: "Package name already exists"

Choose a different name:
- Use scoped package: `@yourusername/strict-env`
- Add suffix: `strict-env-validator`

Update in `package.json` and retry:

```bash
npm publish
```

### Error: "ENEEDAUTH"

Your npm token expired. Re-login:

```bash
npm logout
npm login
```

### Error: "Invalid package.json"

Validate your JSON:

```bash
npm ls
```

Check for syntax errors in `package.json`.

### Build files missing

```bash
npm run build
npm pack --dry-run  # verify dist/ is included
```

---

## 📊 Monitor Your Package

### View download stats

Visit: https://www.npmjs.com/package/strict-env

Scroll to "Package Downloads" section.

### Track over time

Use [npm-stat.com](https://npm-stat.com):
- Enter package name: `strict-env`
- View downloads, trends, version adoption

### Check dependents

Visit: https://www.npmjs.com/package/strict-env?activeTab=dependents

See who's using your package.

---

## 🎯 Next Steps After v1.0.0

1. **Gather feedback** from early users
2. **Plan v1.1.0** features based on issues
3. **Maintain** the package with bug fixes
4. **Improve documentation** based on questions
5. **Consider** framework-specific integrations (Next.js, Express, NestJS)

---

## 📚 Additional Resources

- [npm publishing docs](https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry)
- [SemVer explained](https://semver.org)
- [npm version command](https://docs.npmjs.com/cli/v8/commands/npm-version)
- [npm publish command](https://docs.npmjs.com/cli/v8/commands/npm-publish)

---

## ✅ Final Checklist Before Publishing

```bash
# 1. Clean build
rm -rf dist/
npm run build

# 2. Verify package contents
npm pack --dry-run

# 3. Ensure you're logged in
npm whoami

# 4. Do final test
npm install -g .  # install locally
strict-env help    # test CLI

# 5. Publish
npm publish

# 6. Verify on npm
npm view strict-env
```

**Congratulations!** Your package is now live on npm! 🎉

