/**
 * Architecture Reference - Modular Boundaries
 * This file (ARCHITECTURE.md) explains the strict separation of concerns
 */

# 🏗️ Strict Modular Architecture

## Overview

This project enforces **strict modular boundaries** to ensure clean architecture. Each layer has specific responsibilities and should NOT cross into other layers.

---

## 📊 Architecture Layers

```
┌─────────────────────────────────────────────┐
│  PAGES / COMPOSITION LAYER                  │
│  (app/*/page.tsx, app/layout.tsx)           │
│  • Compose components + hooks                │
│  • Route-level logic                         │
│  • NOT allowed: Direct Firebase calls        │
└─────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────┐
│  HOOKS (Business Logic Layer)               │
│  (hooks/*.ts)                               │
│  • State management                         │
│  • Form logic & validation                  │
│  • Firebase operations delegation           │
│  • NOT allowed: UI rendering                │
└─────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────┐
│  COMPONENTS (Presentation Layer)            │
│  (components/**/\*.tsx)                      │
│  • Pure UI only (dumb components)           │
│  • Receive props, emit callbacks             │
│  • NO state management (except local UI)    │
│  • NO Firebase imports                      │
└─────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────┐
│  UTILITIES & LIBRARIES                      │
│  (lib/*, lib/firebase/*, lib/utils/*)       │
│  • Pure business logic                      │
│  • No React imports (except in certain libs)│
│  • External service integration             │
│  • NO UI rendering                          │
└─────────────────────────────────────────────┘
```

---

## 🎯 Layer Responsibilities

### Layer 1: Pages (Route Composition)

**Location:** `app/**/page.tsx`, `app/**/layout.tsx`

**Responsibilities:**
- Compose hooks + components together
- Manage route-level state
- Handle navigation
- Pass props to components

**Example:**
```typescript
// ✅ CORRECT - app/auth/page.tsx
export default function AuthPage() {
  const login = useLogin();        // Use hook for logic
  const signup = useSignup();      // Use hook for logic

  return (
    <LoginForm                      // Render UI component
      email={login.state.email}
      onEmailChange={login.setEmail}
      onSubmit={login.submit}
    />
  );
}
```

**NOT Allowed in Pages:**
- ❌ Direct Firebase imports: `import { signInWithEmailAndPassword } from 'firebase/auth'`
- ❌ UI rendering logic in hooks directly
- ❌ Component tree inside component files

---

### Layer 2: Hooks (Business Logic)

**Location:** `hooks/*.ts`

**Responsibilities:**
- Manage form state
- Validation logic
- API calls & Firebase operations
- State transformations
- Error handling

**API Pattern:**
```typescript
export interface UseXReturn {
  state: XState;         // All state exposed
  method1: () => void;   // State mutation methods
  method2: (arg) => Promise<void>;
  clearError: () => void;
}

export function useX(): UseXReturn {
  return {
    state,
    method1,
    method2,
    clearError,
  };
}
```

**Example:**
```typescript
// ✅ CORRECT - hooks/useLogin.ts
export function useLogin(): UseLoginReturn {
  const [state, setState] = useState<LoginState>({
    email: "",
    password: "",
    error: null,
    loading: false,
  });

  // Methods to update state
  const setEmail = (email: string) => {
    setState(prev => ({ ...prev, email }));
  };

  // Business logic
  const submit = async () => {
    const error = validate();
    if (error) {
      setState(prev => ({ ...prev, error }));
      return;
    }
    // Call Firebase here
    await signInWithEmailAndPassword(auth, state.email, state.password);
  };

  return { state, setEmail, setPassword, submit, clearError };
}
```

**NOT Allowed in Hooks:**
- ❌ React rendering: `return <div>...</div>`
- ❌ JSX: `return <Component />`
- ❌ useEffect directly updating state from props (use proper patterns)

---

### Layer 3: Components (Presentation / UI)

**Location:** `components/**/*.tsx`

**Responsibilities:**
- Render UI only
- Handle local UI state (e.g., dropdown open/close)
- Receive all data via props
- Emit events via callbacks
- Display received error/loading states

**API Pattern - Pure UI Component:**
```typescript
interface ComponentProps {
  // Data props
  email: string;
  password: string;
  error: string | null;
  loading: boolean;

  // Callback props
  onEmailChange: (email: string) => void;
  onPasswordChange: (password: string) => void;
  onSubmit: () => Promise<void>;
}

export function LoginForm(props: ComponentProps) {
  return <form>...</form>;  // Only UI rendering
}
```

**Examples:**

✅ **Correct - Dumb Component:**
```typescript
// ✅ GOOD - components/Auth/LoginForm.tsx
interface LoginFormProps {
  email: string;
  password: string;
  error: string | null;
  loading: boolean;
  onEmailChange: (email: string) => void;
  onPasswordChange: (password: string) => void;
  onSubmit: () => Promise<void>;
}

export function LoginForm(props: LoginFormProps) {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await props.onSubmit();  // Delegate to parent
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={props.email} onChange={e => props.onEmailChange(e.target.value)} />
      {props.error && <div>{props.error}</div>}
      <button disabled={props.loading}>Sign In</button>
    </form>
  );
}
```

❌ **Incorrect - Smart Component with Logic:**
```typescript
// ❌ WRONG - Logic in component
export function LoginForm() {
  const [email, setEmail] = useState("");
  const handleSubmit = async (e) => {
    // ❌ Firebase logic here!
    await signInWithEmailAndPassword(auth, email, password);
  };
  return <form>...</form>;
}
```

**NOT Allowed in Components:**
- ❌ Firebase imports
- ❌ API calls directly: `await fetch(...)`
- ❌ Business logic: `if (validationFailed) { ... }`
- ❌ Complex state management logic
- ❌ External service calls

**Allowed in Components (Local UI State Only):**
- ✅ Dropdown open/close state: `const [isOpen, setIsOpen] = useState(false)`
- ✅ Tab selection: `const [activeTab, setActiveTab] = useState('profile')`
- ✅ Modal visibility: `const [showModal, setShowModal] = useState(false)`

---

### Layer 4: Utilities & Libraries

**Location:** `lib/firebase/`, `lib/db/`, `lib/ai/`, `lib/utils/`

**Responsibilities:**
- Pure business functions
- External service integration
- Database operations
- API clients
- Utilities & helpers

**Examples:**

```typescript
// ✅ CORRECT - lib/db/firestore.ts
export async function addChatMessage(
  sessionId: string,
  userId: string,
  role: "user" | "assistant",
  content: string
): Promise<string> {
  const messageRef = await addDoc(
    collection(db, "chatSessions", sessionId, "messages"),
    { userId, role, content, createdAt: new Date() }
  );
  return messageRef.id;
}

// ✅ CORRECT - lib/utils/validation.ts
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
```

**NOT Allowed:**
- ❌ React imports (except in specific Firebase auth utilities)
- ❌ UI rendering
- ❌ Component imports

---

## 🚫 Boundary Violations & Fixes

### ❌ Problem 1: Logic in Component

```typescript
// ❌ WRONG
export function LoginForm() {
  const [email, setEmail] = useState("");
  const handleSubmit = async (e) => {
    await signInWithEmailAndPassword(auth, email, password);
  };
  return <form>...</form>;
}
```

**✅ Fix:** Extract to hook

```typescript
// ✅ CORRECT
export function useLogin() {
  const [state, setState] = useState({ email: "", ... });
  const submit = async () => {
    await signInWithEmailAndPassword(auth, state.email, state.password);
  };
  return { state, setEmail: ..., submit };
}

export function LoginForm({ email, onSubmit, ... }) {
  return <form onSubmit={onSubmit}>...</form>;
}
```

---

### ❌ Problem 2: Page importing Firebase directly

```typescript
// ❌ WRONG
export default function AuthPage() {
  const handleLogin = async (email, password) => {
    await signInWithEmailAndPassword(auth, email, password);
  };
  return <div>...</div>;
}
```

**✅ Fix:** Use hook

```typescript
// ✅ CORRECT
export default function AuthPage() {
  const { state, setEmail, submit } = useLogin();
  return <LoginForm ... onSubmit={submit} />;
}
```

---

### ❌ Problem 3: Hook with JSX

```typescript
// ❌ WRONG
export function useLogin() {
  return <div>...</div>;  // ❌ JSX in hook!
}
```

**✅ Fix:** Move JSX to component

```typescript
// ✅ CORRECT
export function useLogin(): UseLoginReturn {
  const [state, setState] = useState(...);
  return { state, setEmail, submit };
}

export function LoginForm(props) {
  const { state, setEmail, submit } = useLogin();
  return <div {...}</div>;  // ✅ JSX in component
}
```

---

### ❌ Problem 4: UI component importing Firebase

```typescript
// ❌ WRONG
import { signInWithEmailAndPassword } from "firebase/auth";

export function LoginForm() {
  return <form>...</form>;
}
```

**✅ Fix:** Remove Firebase import

```typescript
// ✅ CORRECT
// No Firebase imports in components!

interface LoginFormProps {
  onSubmit: () => Promise<void>;
  ...
}

export function LoginForm(props: LoginFormProps) {
  return <form>...</form>;
}
```

---

## 📋 Data Flow Reference

### Example: Login Flow

```
1. USER INTERACTION (Component - UI Layer)
   └─→ User fills email/password, clicks "Sign In"
   
2. COMPONENT EVENT (Component - Presentation Layer)
   └─→ <LoginForm onSubmit={handleSubmit} />
   └─→ handleSubmit() called with form data
   
3. HOOK EXECUTION (Hook - Business Logic Layer)
   └─→ useLogin().submit() called
   └─→ Validates input
   └─→ Calls Firebase
   └─→ Updates state
   
4. STATE UPDATE (Hook State)
   └─→ state.loading = false
   └─→ state.error = null OR error message
   
5. COMPONENT RE-RENDER (Component - Presentation Layer)
   └─→ Component receives updated props
   └─→ Re-renders with new state
   
6. page.tsx Detects Auth Change
   └─→ useAuth hook fires
   └─→ Navigates or updates UI
```

---

## ✅ Recommended File Patterns

### New Feature: Implement in This Order

**Step 1: Create Hook** (`hooks/useFeatureName.ts`)
```typescript
export interface UseFeatureNameReturn {
  state: FeatureNameState;
  method1: () => void;
  method2: (arg) => Promise<void>;
}

export function useFeatureName(): UseFeatureNameReturn {
  // ... logic here
}
```

**Step 2: Create Component** (`components/FeatureName.tsx`)
```typescript
interface FeatureNameProps {
  // Props from hook state
  // Callbacks for hook methods
}

export function FeatureName(props: FeatureNameProps) {
  // ... UI only
}
```

**Step 3: Compose in Page** (`app/feature/page.tsx`)
```typescript
export default function FeaturePage() {
  const { state, method1 } = useFeatureName();
  return <FeatureName ... onAction={method1} />;
}
```

---

## 🔒 Boundary Rules (Strict Enforcement)

| Layer | Can Import From | Cannot Import From |
|-------|-----------------|-------------------|
| **Pages** | Hooks, Components, Utils | Firebase SDK directly |
| **Hooks** | Utils, Firebase, DB | Components, JSX |
| **Components** | Components (ui, Chat, etc.) | Hooks*, Firebase, DB |
| **Utils** | Other Utils, Types | Hooks, Components, JSX |

*Special case: Components receive hook return values as props, never call hooks directly

---

## 🧪 Testing Implications

### Hook Testing
```typescript
// ✅ Easy to test - pure functions
test('useLogin validates email', () => {
  const { state, submit } = renderHook(() => useLogin());
  // Test validation logic
});
```

### Component Testing
```typescript
// ✅ Easy to test - receive all data as props
test('LoginForm displays error', () => {
  render(<LoginForm error="Invalid email" ... />);
  expect(screen.getByText('Invalid email')).toBeInTheDocument();
});
```

### Page Testing
```typescript
// More complex - composition of hooks + components
// Usually test e2e rather than unit
```

---

## 🎯 Best Practices

1. **Props Drilling:** It's OK! Prevents tight coupling
2. **Many Props:** If > 5 props, consider creating a context
3. **Component Composition:** Break large components into smaller ones
4. **Hook Composition:** Hooks can use other hooks
5. **Separation:** Keep business logic and UI completely separate

---

## 📝 Checklist for New Features

- [ ] Logic in hook (`hooks/useFeature.ts`)
- [ ] UI in component (`components/Feature.tsx`)
- [ ] Component receives all props from page or parent
- [ ] No Firebase imports in components
- [ ] No JSX in hooks
- [ ] No state management in components (except local UI)
- [ ] TypeScript interfaces for all props
- [ ] Error handling in hooks, displayed in components
- [ ] Tests for hook logic
- [ ] Tests for component rendering

---

## 🚀 Examples in This Project

### ✅ Auth Flow (Correctly Separated)
- **Hook:** `hooks/useLogin.ts`, `hooks/useSignup.ts`
- **Component:** `components/Auth/LoginForm.tsx`, `components/Auth/SignupForm.tsx`
- **Page:** `app/auth/page.tsx` (composes both)

### ✅ Chat Flow (Correctly Separated)
- **Hook:** `hooks/useChat.ts`
- **Component:** `components/Chat/ChatPanel.tsx`, `components/Chat/ChatHistory.tsx`
- **Page:** `app/chat/page.tsx` (composes both)

### ✅ Settings Flow (Correctly Separated)
- **Hook:** `hooks/useSettingsForm.ts`
- **Page:** `app/settings/page.tsx` (forms UI directly, uses hook)

---

**Version:** 1.0  
**Last Updated:** February 25, 2026  
**Status:** Architecture enforced ✅
