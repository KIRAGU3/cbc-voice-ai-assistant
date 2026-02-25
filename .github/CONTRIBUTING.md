# Contributing Guide

Welcome! This guide explains how to contribute to the cbc-voice-ai project using our Git workflow strategy.

---

## 🌳 Branch Strategy: Git Flow + Feature Branches

### Core Branches

| Branch | Purpose | Protection |
|--------|---------|-----------|
| `main` | Production-ready code | 🔒 Protected, requires PR review |
| `develop` | Integration branch for features | 🔒 Protected, requires PR review |
| `staging` | Pre-production testing (optional) | 🔒 Protected |

**Never commit directly to `main` or `develop`.** Always use feature branches.

---

## 📋 Branch Naming Convention

### Format
```
<type>/<description>
```

### Types & Examples

| Type | Purpose | Example |
|------|---------|---------|
| `feature/` | New features | `feature/auth/add-2fa` |
| `bugfix/` | Bug fixes | `bugfix/validation/email-regex` |
| `hotfix/` | Critical production fixes | `hotfix/auth-token-expiry` |
| `refactor/` | Code improvements | `refactor/hooks/simplify-useauth` |
| `docs/` | Documentation updates | `docs/architecture/update-patterns` |
| `chore/` | Build, deps, config | `chore/update-dependencies` |

### Naming Best Practices

✅ **Good:**
- `feature/chat/message-persistence` (specific, clear)
- `bugfix/dashboard/user-stats-count` (includes component)
- `refactor/utils/improve-validation` (describes improvement)

❌ **Bad:**
- `feature/stuff` (too vague)
- `fix/bug` (no context)
- `my-changes` (not semantic)

---

## 🚀 Development Workflow

### 1️⃣ Start a New Feature

```bash
# Update develop branch
git checkout develop
git pull origin develop

# Create feature branch
git checkout -b feature/your-feature-name
```

### 2️⃣ Implement Your Feature

Follow the **Modular Architecture** (see [ARCHITECTURE.md](../ARCHITECTURE.md)):

1. **Create Hook** (`hooks/useFeature.ts`)
   - Business logic
   - State management
   - Firebase operations

2. **Create Component** (`components/Feature.tsx`)
   - Pure UI only
   - Receives props
   - No Firebase imports

3. **Compose in Page** (`app/feature/page.tsx`)
   - Uses hook for logic
   - Renders component
   - Handles routing

4. **Add Tests**
   - Hook tests: `__tests__/hooks/useFeature.test.ts`
   - Component tests: `__tests__/components/Feature.test.tsx`

### 3️⃣ Commit Your Work

Use conventional commit messages:

```bash
git add .
git commit -m "feat: add message persistence to chat"
git commit -m "fix: correct email validation regex"
git commit -m "refactor: simplify useChat hook logic"
git commit -m "docs: update architecture guide"
git commit -m "test: add tests for chat persistence"
```

**Commit Message Format:**
```
<type>: <description>

<optional body with details>

Fixes: #123
```

**Types:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`

### 4️⃣ Push and Create Pull Request

```bash
# Push your branch
git push origin feature/your-feature-name

# Create PR on GitHub/GitLab
# Set base branch: develop (not main!)
# Add a clear title and description
```

### 5️⃣ PR Checklist

Before submitting, ensure:

- [ ] Branch created from `develop` (not `main`)
- [ ] All tests pass locally: `npm test`
- [ ] Type checking passes: `npm run type-check`
- [ ] Linting passes: `npm run lint`
- [ ] Follows architecture layers (hook → component → page)
- [ ] No Firebase imports in components
- [ ] No JSX in hooks
- [ ] Clear commit messages
- [ ] PR description explains what changed and why

### 6️⃣ Code Review & Merge

- Address reviewer feedback
- Keep branch up-to-date if `develop` has new commits:
  ```bash
  git fetch origin
  git merge origin/develop
  # or
  git rebase origin/develop
  ```
- Once approved, merge to `develop`
- Delete feature branch after merge

---

## 🏗️ Architecture Alignment

Each feature must respect the **4-layer architecture**:

### ✅ Correct Layer Assignment

| Layer | File Location | Responsibility |
|-------|---------------|-----------------|
| **Pages** | `app/*/page.tsx` | Compose hooks + components |
| **Hooks** | `hooks/*.ts` | Business logic, state, Firebase |
| **Components** | `components/**/*.tsx` | Pure UI only |
| **Utils** | `lib/**/*.ts` | Pure functions, no React |

### ❌ Common Violations to Avoid

```typescript
// ❌ WRONG: Firebase in component
export function MyComponent() {
  onSubmit={() => signInWithEmailAndPassword(...)}
}

// ✅ CORRECT: Firebase in hook, passed as callback
export function MyComponent({ onSubmit }) {
  onSubmit={() => props.onSubmit()}
}
```

See [ARCHITECTURE.md](../ARCHITECTURE.md) for detailed guidelines.

---

## 🔄 Release Process

### Creating a Release

```bash
# Ensure develop is up-to-date
git checkout develop
git pull origin develop

# Create release branch
git checkout -b release/1.2.0

# Update version in package.json
npm version minor  # or major/patch

# Commit version bump
git commit -m "chore: bump version to 1.2.0"
git push origin release/1.2.0

# Create PR from release/1.2.0 → main
```

### Merging Release to Production

```bash
# After review, merge release to main
git checkout main
git pull origin main
git merge release/1.2.0
git tag -a v1.2.0 -m "Release version 1.2.0"
git push origin main --tags

# Merge back to develop
git checkout develop
git merge main
git push origin develop

# Delete release branch
git branch -d release/1.2.0
git push origin --delete release/1.2.0
```

### Critical Hotfixes

```bash
# Create hotfix from main (not develop!)
git checkout main
git pull origin main
git checkout -b hotfix/critical-issue

# Fix, test, commit
git commit -m "fix: critical auth token expiry issue"

# Merge to both main and develop
git checkout main
git merge hotfix/critical-issue
git tag -a v1.2.1 -m "Hotfix v1.2.1"
git push origin main --tags

git checkout develop
git merge hotfix/critical-issue
git push origin develop

# Clean up
git branch -d hotfix/critical-issue
git push origin --delete hotfix/critical-issue
```

---

## 🧪 Running Tests Before PR

```bash
# Run all tests
npm test

# Run specific test
npm test -- hooks/useChat

# Watch mode
npm test -- --watch

# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format
```

---

## 📌 Branch Protection Rules

The following rules are enforced on `main` and `develop`:

✅ **Require pull request review before merging**
- Minimum 1 approval required
- Dismiss stale reviews on new commits

✅ **Require status checks to pass**
- All tests must pass
- Type checking must pass
- Linting must pass

✅ **Require branches to be up to date**
- Must merge latest `develop` before merging PR

✅ **Require signed commits**
- Sign commits with GPG key (optional but recommended)

---

## 💡 Tips & Best Practices

### Branch Naming
- Use lowercase and hyphens: `feature/chat-persistence` (not `feature/ChatPersistence`)
- Keep it concise: `feature/auth-2fa` (not `feature/adding-two-factor-authentication`)
- Reference the component/layer: `feature/hooks/optimize-useauth`

### Commits
- Make atomic commits (one logical change per commit)
- Write clear messages from the perspective of the change
- Link to issues: `Fixes: #123`, `Refs: #456`

### Pull Requests
- Write descriptive PR titles and descriptions
- Reference related issues
- Add screenshots/demos for UI changes
- Explain why the change was made, not just what changed

### Code Review
- Be respectful and constructive
- Approve when satisfied with changes
- Request changes if issues found
- Use "suggestion" mode for non-blocking improvements

---

## 🚫 Common Mistakes to Avoid

| ❌ Mistake | ✅ Correct |
|-----------|-----------|
| Commit to `main` directly | Create PR from feature branch |
| Name branch: `mychanges` | Name: `feature/auth/add-2fa` |
| Use `develop` as base for PR | Use `develop` (never `main`) |
| Mix UI logic in component | Put logic in hook, UI in component |
| Large commits (many files) | Atomic commits (focused changes) |
| Ignore failing tests | Fix failures before PR |
| Force push to shared branches | Never force push `main`/`develop` |

---

## 📞 Questions or Issues?

If you have questions about the workflow:
1. Check this guide and [ARCHITECTURE.md](../ARCHITECTURE.md)
2. Review existing PRs for examples
3. Ask in team discussions or issues

---

## ✨ Thank You!

Thank you for contributing to cbc-voice-ai! Please follow this guide to keep our codebase clean, organized, and collaborative.

**Happy coding! 🚀**
