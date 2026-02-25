/**
 * Documentation Index & Quick Reference
 * All documentation for the CBC Voice AI Assistant project
 */

# 📚 Documentation Index

## 🎯 Start Here

**New to the project?** Start with these files in order:

1. **[START_HERE.md](./START_HERE.md)** - First file to read (project overview)
2. **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Understand the strict modular architecture
3. **[COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md)** - See copy-paste templates for implementing features
4. **[QUICK_START.md](./QUICK_START.md)** - Set up the project locally

---

## 📖 Complete Documentation Map

### Architecture & Design (⭐ Must Read)

| Document | Purpose | Read When |
|----------|---------|-----------|
| [ARCHITECTURE.md](./ARCHITECTURE.md) | **Strict layer boundaries**, rules, diagrams | Before writing code |
| [REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md) | Details of refactoring done, before/after | Understanding changes |
| [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) | **Copy-paste templates** for all patterns | Creating new features |
| [MODULAR_ARCHITECTURE_OVERVIEW.md](./MODULAR_ARCHITECTURE_OVERVIEW.md) | High-level overview of architecture | Getting oriented |
| [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) | File and folder organization | Finding files |

### Setup & Getting Started

| Document | Purpose | Read When |
|----------|---------|-----------|
| [START_HERE.md](./START_HERE.md) | First overview for new developers | First time |
| [QUICK_START.md](./QUICK_START.md) | Fast setup (5 minutes) | Need to start NOW |
| [GETTING_STARTED.md](./GETTING_STARTED.md) | Detailed setup guide | Prefer detailed instructions |
| [DEVELOPMENT.md](./DEVELOPMENT.md) | Dev environment setup, running locally | Before development |

### Deployment & DevOps

| Document | Purpose | Read When |
|----------|---------|-----------|
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Deploy to Vercel & Firebase Hosting | Ready to deploy |

### Reference

| Document | Purpose | Read When |
|----------|---------|-----------|
| [FILE_INVENTORY.md](./FILE_INVENTORY.md) | List of all files in project | Finding specific file |
| [README.md](./README.md) | Project overview and credit | Project introduction |

---

## 🎓 Learning Path (Based on Your Role)

### 👨‍💻 New Developer

```
1. [START_HERE.md](./START_HERE.md)           (5 min)
2. [ARCHITECTURE.md](./ARCHITECTURE.md)       (30 min)
3. [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) (20 min)
4. [QUICK_START.md](./QUICK_START.md)         (5 min)
5. Code review of components/ and hooks/      (30 min)
6. Run locally and modify a component         (60 min)
Total: ~3 hours
```

### 🏗️ Backend Developer

```
1. [ARCHITECTURE.md](./ARCHITECTURE.md)       (30 min)
   → Focus on: Utilities, Firebase Setup
2. [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) (10 min)
   → Find: lib/firebase/, lib/db/, lib/ai/
3. [DEVELOPMENT.md](./DEVELOPMENT.md)         (10 min)
4. Review: lib/firebase/admin.ts              (20 min)
5. Review: app/api/ai/route.ts                (30 min)
Total: ~2 hours
```

### 🎨 Frontend Developer

```
1. [ARCHITECTURE.md](./ARCHITECTURE.md)       (30 min)
   → Focus on: Component Layer, Hooks
2. [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) (30 min)
   → Focus on: Templates 1-3
3. Review: components/Auth/*.tsx              (20 min)
4. Review: components/Chat/*.tsx              (20 min)
5. [QUICK_START.md](./QUICK_START.md)         (5 min)
Total: ~2 hours
```

### 🚀 DevOps / Deployment

```
1. [DEPLOYMENT.md](./DEPLOYMENT.md)           (30 min)
2. [DEVELOPMENT.md](./DEVELOPMENT.md)         (15 min)
3. [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) (5 min)
Total: ~1 hour
```

### 📋 Project Manager / Product Owner

```
1. [README.md](./README.md)                   (10 min)
2. [START_HERE.md](./START_HERE.md)           (10 min)
3. [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) (10 min)
Total: ~30 min
```

---

## 🔍 Quick Reference by Topic

### Understanding the Architecture

**"How are components and business logic separated?"**
→ Read [ARCHITECTURE.md](./ARCHITECTURE.md) → Section "Layer Responsibilities"

**"I want to create a new form"**
→ Read [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) → Template 1

**"I want to add a data display list"**
→ Read [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) → Template 2

**"What files changed in the refactoring?"**
→ Read [REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md) → Section "Detailed Changes"

### Setting Up

**"I need to run this locally"**
→ Read [QUICK_START.md](./QUICK_START.md)

**"Need detailed instructions"**
→ Read [GETTING_STARTED.md](./GETTING_STARTED.md)

**"I need to deploy to production"**
→ Read [DEPLOYMENT.md](./DEPLOYMENT.md)

### Finding Code

**"Where is Firebase initialization?"**
→ Read [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) → `lib/firebase/`

**"Where are API routes?"**
→ Read [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) → `app/api/`

**"Where are components?"**
→ Read [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) → `components/`

**"List all files?"**
→ Read [FILE_INVENTORY.md](./FILE_INVENTORY.md)

---

## 📚 Documentation by Layer

### 🖥️ Components Layer
- [ARCHITECTURE.md](./ARCHITECTURE.md) → Layer 3
- [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) → Templates 1-3
- [REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md) → "Refactored Components"

**Example Components:**
- `components/Auth/LoginForm.tsx` - Pure UI component
- `components/Chat/ChatPanel.tsx` - Pure UI component

### 🎣 Hooks Layer
- [ARCHITECTURE.md](./ARCHITECTURE.md) → Layer 2
- [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) → Templates 4-5
- [REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md) → "New Hooks Created"

**Example Hooks:**
- `hooks/useLogin.ts` - Form state & logic
- `hooks/useChat.ts` - Chat state & operations

### 📄 Pages Layer
- [ARCHITECTURE.md](./ARCHITECTURE.md) → Layer 1
- [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) → "Step 3: Use in Page"

**Example Pages:**
- `app/auth/page.tsx` - Compose auth hooks/components
- `app/chat/page.tsx` - Compose chat hooks/components

### 📦 Libraries Layer
- [ARCHITECTURE.md](./ARCHITECTURE.md) → Layer 4
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) → `lib/`
- [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) → Template 4

**Example Libraries:**
- `lib/firebase/client.ts` - Firebase client setup
- `lib/db/firestore.ts` - Database operations
- `lib/utils/validation.ts` - Validation functions

---

## ✅ Architecture Enforcement

### Rules (No Exceptions!)

| ❌ NEVER Do | ✅ DO Instead | Reference |
|-----------|--------------|-----------|
| Firebase in components | Import Firebase from hooks | [ARCHITECTURE.md](./ARCHITECTURE.md) → Boundary Violations |
| Business logic in components | Move to hooks | [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) → Step 1 |
| JSX in hooks | Create component for rendering | [ARCHITECTURE.md](./ARCHITECTURE.md) → Layer 2 |
| API calls in components directly | Use hooks | [REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md) → Problem 1 |
| Complex state in components | Use hooks | [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) → Template 1 |

### Code Review Checklist

Before pushing code, verify:

- [ ] No Firebase imports in `components/`
- [ ] No JSX in `hooks/`
- [ ] Components receive all data as props
- [ ] Components emit all actions via callbacks
- [ ] Hooks have no component imports
- [ ] Pages compose hooks and components
- [ ] TypeScript strict mode passes
- [ ] All patterns match [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md)

See [ARCHITECTURE.md](./ARCHITECTURE.md) → "Boundary Rules" for complete matrix

---

## 🔗 Cross-References

### From [ARCHITECTURE.md](./ARCHITECTURE.md)
- Issue with logic in component? → [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md)
- Want to see refactored examples? → [REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md)
- Need templates? → [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md)

### From [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md)
- Want to understand why? → [ARCHITECTURE.md](./ARCHITECTURE.md)
- See real example? → [REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md)

### From [REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md)
- Want patterns for similar feature? → [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md)
- Need architecture rules? → [ARCHITECTURE.md](./ARCHITECTURE.md)

---

## 📱 Quick Links

### File Paths
- **Architecture**: [ARCHITECTURE.md](./ARCHITECTURE.md)
- **Patterns**: [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md)
- **Refactoring**: [REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md)
- **Overview**: [MODULAR_ARCHITECTURE_OVERVIEW.md](./MODULAR_ARCHITECTURE_OVERVIEW.md)
- **Structure**: [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)
- **Start**: [START_HERE.md](./START_HERE.md)
- **Quick Setup**: [QUICK_START.md](./QUICK_START.md)
- **Development**: [DEVELOPMENT.md](./DEVELOPMENT.md)
- **Deploy**: [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## ❓ FAQ

**Q: Where should I put business logic?**
A: In hooks. See [ARCHITECTURE.md](./ARCHITECTURE.md) → Layer 2

**Q: Can I use Firebase in components?**
A: No. Use hooks instead. See [ARCHITECTURE.md](./ARCHITECTURE.md) → Boundary Rules

**Q: How do I create a new feature?**
A: Follow [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) templates

**Q: What changed during refactoring?**
A: See [REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md)

**Q: How do I test components?**
A: With fixture props. See [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) → Testing Implications

**Q: How do I test hooks?**
A: With renderHook. See [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) → Testing Implications

**Q: Can components call hooks?**
A: Yes! Pages and components can call hooks.

**Q: Can hooks call hooks?**
A: Yes! Custom hooks commonly use other hooks.

**Q: Can components call components?**
A: Yes! Composition is encouraged.

**Q: Can components call utilities?**
A: Only if utilities don't have side effects (pure functions).

---

## 🎓 Key Documents by Scenario

### Joining the team?
1. [START_HERE.md](./START_HERE.md)
2. [ARCHITECTURE.md](./ARCHITECTURE.md)
3. [QUICK_START.md](./QUICK_START.md)

### Fixing a bug?
1. [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Find the file
2. [ARCHITECTURE.md](./ARCHITECTURE.md) - Understand its layer
3. Fix it following patterns from [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md)

### Adding a feature?
1. [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) - Choose appropriate template
2. Create hook/component following template
3. Test using patterns shown in template

### Code review?
1. [ARCHITECTURE.md](./ARCHITECTURE.md) → Boundary Rules
2. Check against checklist above
3. Reference [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md) for patterns

### Deploying?
1. [DEVELOPMENT.md](./DEVELOPMENT.md) - Environment setup
2. [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment steps

---

## 📊 Documentation Statistics

- **Total Documents:** 13
- **Architecture Docs:** 5 (ARCHITECTURE.md, REFACTORING_SUMMARY.md, COMPONENT_PATTERNS.md, MODULAR_ARCHITECTURE_OVERVIEW.md, this index)
- **Setup Docs:** 4 (START_HERE.md, QUICK_START.md, GETTING_STARTED.md, DEVELOPMENT.md)
- **Reference Docs:** 3 (PROJECT_STRUCTURE.md, FILE_INVENTORY.md, README.md)
- **Total Pages:** ~100+
- **Code Examples:** 50+
- **Templates:** 5 copy-paste ready

---

## ✨ Document Quality

All documents include:
- ✅ Clear section headers
- ✅ Table of contents
- ✅ Code examples
- ✅ Quick reference tables
- ✅ Links to related docs
- ✅ Updated dates
- ✅ Version numbers
- ✅ Status indicators

---

## 🚀 Using This Index

1. **Find your role** in "Quick Reference by Topic"
2. **Read the relevant document**
3. **Bookmark key sections** for future reference
4. **Share relevant sections** with team members

---

**Last Updated:** February 25, 2026  
**Version:** 1.0  
**Status:** ✅ Complete

**Pro Tip:** Use Ctrl+F (Cmd+F) to search within documents for specific terms.

