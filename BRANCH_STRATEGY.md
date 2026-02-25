# 🌳 Git Branch Strategy

This document outlines the complete Git branch strategy for cbc-voice-ai.

---

## 📊 Overview

We use **Git Flow** with **semantic branching** to maintain clean, organized development:

```
main              ← Production releases (tagged versions)
  ↑
release/x.y.z     ← Release candidates (merged back to develop)
  ↑
develop           ← Integration branch (accumulates features)
  ↑
feature/...       ← Feature branches (from develop)
bugfix/...        ← Bug fix branches (from develop)
refactor/...      ← Refactoring branches (from develop)
hotfix/...        ← Critical fixes (from main, merged to both)
docs/...          ← Documentation (from develop)
```

---

## 🎯 Core Branches

### `main` (Production)
- **Purpose:** Production-ready, deployable code
- **Protection:** 🔒 Requires PR review, all tests pass
- **Created from:** `release/x.y.z` branches or `hotfix/` branches
- **Merges back to:** `develop` after release
- **Tagging:** Tagged with version (v1.2.0, v1.2.1, etc.)

```bash
# Merge a release to production
git checkout main
git merge release/1.2.0
git tag -a v1.2.0 -m "Release version 1.2.0"
git push origin main --tags
```

### `develop` (Integration)
- **Purpose:** Integration branch where features come together
- **Protection:** 🔒 Requires PR review, all tests pass
- **Created from:** `main` (initial setup)
- **Feature branches branch from here**
- **Release branches created from here**

```bash
# Typical setup
git checkout -b develop
git push origin develop
```

### `staging` (Optional Pre-Production)
- **Purpose:** Pre-production testing environment
- **Protection:** ✅ Recommended for QA/UAT teams
- **Created from:** Release branches or `develop`
- **Use case:** Test before production deploy

---

## 📋 Feature Branch Types

### `feature/*` - New Features
- Branch from: `develop`
- Merge back to: `develop` via PR
- Naming: `feature/component/description`

```bash
# Examples
git checkout -b feature/auth/add-2fa
git checkout -b feature/chat/persistent-messages
git checkout -b feature/dashboard/user-analytics
git checkout -b feature/ui/dark-mode
```

### `bugfix/*` - Bug Fixes (Non-Critical)
- Branch from: `develop`
- Merge back to: `develop` via PR
- Naming: `bugfix/component/issue-description`

```bash
# Examples
git checkout -b bugfix/auth/email-validation-regex
git checkout -b bugfix/chat/message-not-sending
git checkout -b bugfix/dashboard/stats-count-incorrect
```

### `hotfix/*` - Critical Production Fixes
- Branch from: `main` ⚠️ NOT from develop
- Merge back to: **BOTH** `main` and `develop`
- Naming: `hotfix/issue-description`
- **Used only for critical production bugs**

```bash
# Critical issue in production
git checkout main
git pull origin main
git checkout -b hotfix/auth-token-expiry-crash

# Fix the issue, commit, then:
git checkout main
git merge hotfix/auth-token-expiry-crash
git tag -a v1.2.1 -m "Hotfix: auth token expiry"
git push origin main --tags

# IMPORTANT: Also merge to develop
git checkout develop
git merge hotfix/auth-token-expiry-crash
git push origin develop
```

### `refactor/*` - Code Improvements
- Branch from: `develop`
- Merge back to: `develop` via PR
- Naming: `refactor/layer/what-improved`

```bash
# Examples
git checkout -b refactor/hooks/simplify-useauth
git checkout -b refactor/components/reduce-prop-drilling
git checkout -b refactor/utils/improve-performance
```

### `docs/*` - Documentation Updates
- Branch from: `develop`
- Merge back to: `develop` via PR
- Naming: `docs/file-or-topic`

```bash
# Examples
git checkout -b docs/architecture/update-guidelines
git checkout -b docs/setup/improve-instructions
```

### `chore/*` - Maintenance Tasks
- Branch from: `develop`
- Merge back to: `develop` via PR
- Naming: `chore/what-changed`

```bash
# Examples
git checkout -b chore/update-dependencies
git checkout -b chore/security-audit
git checkout -b chore/ci-cd-improvements
```

---

## 🔄 Common Workflows

### Starting a New Feature

```bash
# 1. Update develop
git checkout develop
git pull origin develop

# 2. Create feature branch
git checkout -b feature/your-component/your-feature

# 3. Make changes (follow architecture patterns)
# - Create hook in hooks/
# - Create component in components/
# - Compose in app/*/page.tsx

# 4. Commit with semantic messages
git add .
git commit -m "feat: add feature description"

# 5. Push to origin
git push origin feature/your-component/your-feature

# 6. Create PR on GitHub/GitLab (base: develop)
```

### Creating a Release

```bash
# 1. Create release branch from develop
git checkout develop
git pull origin develop
git checkout -b release/1.2.0

# 2. Update version
npm version minor  # Updates package.json, creates git tag

# 3. Commit and push
git push origin release/1.2.0

# 4. Create PR (base: main)
# 5. After review and approval:

git checkout main
git pull origin main
git merge release/1.2.0
git tag -a v1.2.0 -m "Release v1.2.0"
git push origin main --tags

# 6. Merge back to develop
git checkout develop
git merge main
git push origin develop

# 7. Delete release branch
git branch -d release/1.2.0
git push origin --delete release/1.2.0
```

### Fixing a Critical Production Bug

```bash
# 1. Create hotfix from main
git checkout main
git pull origin main
git checkout -b hotfix/critical-issue

# 2. Fix and test
git add .
git commit -m "fix: critical production issue description"

# 3. Merge to main
git checkout main
git merge hotfix/critical-issue
git tag -a v1.2.1 -m "Hotfix v1.2.1"
git push origin main --tags

# 4. Merge to develop too!
git checkout develop
git merge hotfix/critical-issue
git push origin develop

# 5. Clean up
git branch -d hotfix/critical-issue
git push origin --delete hotfix/critical-issue
```

---

## 📌 Naming Conventions

### Format
```
<type>/<description>
```

### Rules
- ✅ Use **lowercase** and **hyphens**: `feature/auth-2fa` (NOT `feature/Auth2FA`)
- ✅ Keep **concise**: `feature/chat-messages` (NOT `feature/add-persistent-message-storage-with-retry-logic`)
- ✅ **Component-specific**: `feature/dashboard/user-stats` shows it's for dashboard
- ✅ **Prefix with type**: `feature/`, `bugfix/`, `hotfix/`, `refactor/`, etc.

### Examples

| ✅ Good | ❌ Bad |
|---------|-------|
| `feature/auth/add-2fa` | `feature/stuff`, `add-2fa`, `auth_2fa` |
| `bugfix/chat/message-not-sending` | `bugfix/bug`, `fix/issue` |
| `refactor/hooks/simplify-useauth` | `refactor/code`, `improve-stuff` |
| `hotfix/token-expiry-crash` | `hotfix/critical`, `URGENT` |
| `docs/setup/improve-readme` | `doc/read`, `update-docs` |

---

## 📊 Branch Protection Settings

### For `main` and `develop`

Enforce via GitHub/GitLab settings:

```
✅ Require pull request reviews before merging
   - Require approval count: 1+
   - Require code owner review: Yes
   - Dismiss stale PR approvals: Yes

✅ Require status checks
   - Require passing tests
   - Require passing type check
   - Require passing lint

✅ Require branches to be up to date
   - Synced with base branch before merge

✅ Include administrators
   - Rules apply to everyone (no exceptions)

✅ Restrict who can force push
   - Disable force push to main/develop
```

---

## 🚀 Deployment Strategy

### Development Environment
- Deploy from: `develop` branch
- Automatic: On every commit to develop
- Purpose: Test latest features

### Staging Environment
- Deploy from: `release/x.y.z` branches
- Manual: When release candidate is ready
- Purpose: QA/UAT testing

### Production Environment
- Deploy from: `main` branch (tagged)
- Manual: Only after release is approved
- Purpose: Live production

```
develop → [Auto Deploy] → Dev Env
release/x.y.z → [Manual] → Staging Env
main (tagged) → [Manual] → Production Env
```

---

## 🔐 Commit Message Standards

Follow **Conventional Commits** format:

```
<type>: <description>

<optional detailed body>

Fixes: #123
Refs: #456
```

### Types
- `feat:` - New feature
- `fix:` - Bug fix
- `refactor:` - Code reorganization (no behavior change)
- `docs:` - Documentation changes
- `test:` - Test additions/updates
- `perf:` - Performance improvement
- `chore:` - Build, deps, config changes
- `ci:` - CI/CD changes

### Examples
```bash
git commit -m "feat: add two-factor authentication to login"
git commit -m "fix: correct email validation regex"
git commit -m "refactor: simplify useChat hook logic"
git commit -m "docs: update architecture guide"
git commit -m "test: add tests for chat persistence"
git commit -m "chore: update dependencies to latest"
```

### With Issue References
```bash
git commit -m "fix: prevent auth token expiration crash

Previously, expired tokens would cause the app to crash.
Now we detect expiration and refresh gracefully.

Fixes: #123"
```

---

## ❓ Common Questions

### Q: Can I merge feature branches directly to main?
**A:** No. Always merge to `develop` first. `main` only receives code from release branches.

### Q: What if I accidentally branched from main?
**A:** No problem! Just rebase onto develop:
```bash
git rebase origin/develop
git push -f origin your-branch
```

### Q: How do I keep my branch up-to-date with develop?
**A:** Two options:
```bash
# Option 1: Merge (keeps history)
git merge origin/develop

# Option 2: Rebase (cleaner history)
git rebase origin/develop
git push -f origin your-branch  # Force push after rebase
```

### Q: When do I use hotfix vs bugfix?
- **hotfix:** Critical bug in production (immediate fix needed)
- **bugfix:** Non-critical bug in development (can wait for next release)

### Q: Should I squash commits before merging?
**A:** Usually no. Keep atomic commits. Squash only if you have many "work in progress" commits.

### Q: How do I delete a branch?
```bash
# Local deletion
git branch -d feature/your-branch

# Remote deletion
git push origin --delete feature/your-branch

# Both
git branch -d feature/your-branch && git push origin --delete feature/your-branch
```

---

## 📚 Related Documentation

- [CONTRIBUTING.md](./.github/CONTRIBUTING.md) - Contribution workflow guide
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Code organization and layer boundaries
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Directory structure

---

**Last Updated:** February 25, 2026  
**Status:** Active ✅
