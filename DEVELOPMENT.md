# CBC Voice AI Assistant - Development Guide

## 🏗️ Architecture Principles

This project follows **Clean Architecture** with strict separation of concerns:

### Layer 1: Framework/Presentation (App Router)
- Pages in `app/` directory
- Layouts and routing
- Client components with `"use client"` directive

### Layer 2: UI Components
- `components/ui/` - Base components (Button, Input, etc.)
- `components/Chat/` - Feature-specific components
- `components/Auth/` - Auth-specific components
- **Rule:** Components are dumb, receive props, emit callbacks

### Layer 3: Business Logic
- `hooks/` - State management and side effects
- `lib/` - Pure business logic functions
- **Rule:** No React imports except hooks

### Layer 4: Data Layer
- `lib/firebase/` - SDK setup
- `lib/db/` - Database operations (Firestore)
- `lib/ai/` - AI integration (Vertex AI)
- **Rule:** All external integrations isolated here

### Layer 5: Infrastructure
- `app/api/` - Backend APIs
- `middleware.ts` - Route protection
- Environment configuration

## 🔐 Firebase SDK Separation

### ✅ Client SDK (`lib/firebase/client.ts`)
Used in: Client Components, Hooks, Pages with `"use client"`

```typescript
// ✅ OK - Client-side authentication
import { auth } from '@/lib/firebase/client';
import { signInWithEmailAndPassword } from 'firebase/auth';

// Usage in component
const [user, setUser] = useState(null);
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, setUser);
  return () => unsubscribe();
}, []);
```

### ✅ Admin SDK (`lib/firebase/admin.ts`)
Used ONLY in: API routes (`app/api/`)

```typescript
// ✅ OK - Server-side database operations
import { adminFirestore } from '@/lib/firebase/admin';

// In API route
export async function POST(request) {
  const doc = await adminFirestore.collection('documents').doc(id).get();
  return Response.json(doc.data());
}
```

### ❌ NEVER Mix
```typescript
// ❌ WRONG - Admin SDK in client component
// lib/firebase/admin.ts should NOT be imported in components

// ❌ WRONG - Client SDK in API route
// lib/firebase/client.ts should NOT be imported in app/api/
```

## 🤖 AI Integration

### AI Gateway Pattern
All AI calls go through `/app/api/ai/route.ts`:

```
User Message
    ↓
useChat hook
    ↓
POST /api/ai
    ↓
Firebase Auth Verification (Admin SDK)
    ↓
Fetch Chat History (Admin Firestore)
    ↓
Call Vertex AI (Server-side only)
    ↓
Save Response to Firestore
    ↓
Return to Client
```

### Why Only From API?
1. **Security:** API key & credentials never exposed
2. **Cost Control:** Track API usage server-side
3. **Rate Limiting:** Implement per-user limits
4. **Audit:** Log all AI interactions
5. **Performance:** Batch requests, cache responses

## 🔄 Data Flow Examples

### Chat Message Flow
```
ChatPanel Component
  ↓ (user types + clicks send)
useChat hook.sendMessage()
  ↓ (validates input)
POST /api/ai
  ↓ (with Authorization header)
Middleware (verify token)
  ↓
Get chat history (Admin Firestore)
  ↓
Call Vertex AI
  ↓
Save response (Admin Firestore)
  ↓
Return response
  ↓
useChat updates state
  ↓
ChatPanel re-renders
```

### Authentication Flow
```
LoginForm Component
  ↓ (user enters credentials)
signInWithEmailAndPassword()
  ↓ (Firebase SDK)
Auth state updated
  ↓
useAuth hook detects change
  ↓
Fetch user profile from Firestore
  ↓
useAuth updates state
  ↓
Navigation updated (redirects to dashboard)
```

## 📋 Type Safety

### Global Types (`types/index.ts`)
Shared across the app:

```typescript
export interface ChatContextType {
  sessions: ChatSession[];
  messages: ChatMessage[];
  sendMessage: (content: string) => Promise<void>;
}
```

### Local Types
Specific to features:

```typescript
// components/Chat/ChatPanel.tsx
interface ChatPanelProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => Promise<void>;
}
```

### Database Types (`lib/firebase/types.ts`)
Mirror Firestore schema:

```typescript
interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  createdAt: Date;
  updatedAt: Date;
}
```

## 🔒 Security Best Practices

### Environment Variables
```bash
# ✅ Public (exposed in client)
NEXT_PUBLIC_FIREBASE_API_KEY=...

# ❌ Private (server-side only)
FIREBASE_ADMIN_PRIVATE_KEY=...
```

### Firestore Security Rules
```
✅ Read-only for own documents
✅ Write-only for authenticated users
✅ Server-side can do anything (via admin SDK)
❌ Never allow public reads/writes
```

### API Route Protection
```typescript
// Verify token in every request
const idToken = authHeader.substring(7);
const decodedToken = await adminAuth.verifyIdToken(idToken);
const userId = decodedToken.uid;
```

## 🧩 Adding New Features

### Example: Add "Speech Synthesis" Output

1. **Create Hook** (`hooks/useSpeechSynthesis.ts`)
```typescript
export function useSpeechSynthesis() {
  const speak = async (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
  };
  return { speak };
}
```

2. **Update Component** (`components/Chat/ChatPanel.tsx`)
```typescript
const { speak } = useSpeechSynthesis();

// In message render
<button onClick={() => speak(message.content)}>
  🔊 Speak
</button>
```

3. **No API Changes** - Everything client-side

### Example: Add "Export Chat as PDF"

1. **Create Utility** (`lib/export/pdf.ts`)
```typescript
export async function generateChatPDF(messages: ChatMessage[]) {
  // Use library like pdfkit
  const doc = new PDFDocument();
  messages.forEach(msg => doc.text(msg.content));
  return doc.getStream();
}
```

2. **Create API Route** (`app/api/export/route.ts`)
```typescript
export async function POST(request: NextRequest) {
  const { sessionId } = await request.json();
  const messages = await getChatMessagesAdmin(sessionId);
  const pdf = await generateChatPDF(messages);
  return new Response(pdf, { headers: { 'Content-Type': 'application/pdf' } });
}
```

3. **Add UI Button** in ChatPanel

## 🧪 Testing

### Unit Tests
```typescript
// __tests__/lib/db/firestore.test.ts
describe('getChatSessions', () => {
  it('should return user sessions', async () => {
    const sessions = await getChatSessions('user-123');
    expect(sessions).toHaveLength(2);
  });
});
```

### Component Tests
```typescript
// __tests__/components/Button.test.tsx
describe('Button', () => {
  it('should render and click', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

Run tests:
```bash
npm test
npm test -- --watch
npm test -- --coverage
```

## 🚀 Performance Optimization

### Image Optimization
```typescript
import Image from 'next/image';

<Image
  src="/avatar.png"
  alt="User avatar"
  width={48}
  height={48}
/>
```

### Code Splitting
```typescript
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
});
```

### Data Fetching
```typescript
// Server component - fetch at build time
export const revalidate = 3600; // revalidate every hour

async function getData() {
  const res = await fetch('...');
  return res.json();
}
```

## 📚 Useful Resources

- [Next.js 15 Docs](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Vertex AI Documentation](https://cloud.google.com/vertex-ai/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📞 Common Issues & Solutions

### "Firebase SDK has already been initialized"
**Problem:** Multiple Firebase initializations
**Solution:** Check `client.ts` uses `getApps()` guard

### "Cannot use admin SDK in client component"
**Problem:** Imported `admin.ts` in component
**Solution:** Move logic to API route or hook

### "Firestore permission denied"
**Problem:** Security rules too restrictive
**Solution:** Check `firestore.rules` and user UID

### "Vertex AI API not enabled"
**Problem:** API not enabled in GCP project
**Solution:** Enable in GCP console

## 🎯 Code Review Checklist

- [ ] No admin SDK imports in components
- [ ] No client SDK imports in API routes
- [ ] All async functions have error handling
- [ ] TypeScript types defined for new data
- [ ] Components are under 300 lines
- [ ] No console.log in production code
- [ ] Environment variables documented
- [ ] Firestore rules updated if needed
- [ ] Tests pass: `npm test`
- [ ] No TypeScript errors: `npm run type-check`
