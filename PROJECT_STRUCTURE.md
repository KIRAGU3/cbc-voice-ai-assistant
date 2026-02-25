# Project Structure Overview

## 📁 Complete File Tree

```
cbc-voice-ai/
├── 📄 Core Configuration
│   ├── package.json                 # Dependencies & scripts
│   ├── tsconfig.json               # TypeScript config
│   ├── next.config.ts              # Next.js config
│   ├── tailwind.config.ts           # Tailwind CSS config
│   ├── postcss.config.js            # PostCSS config
│   ├── jest.config.js               # Jest testing config
│   ├── jest.setup.js                # Jest setup file
│   └── .eslintrc.json              # ESLint config
│
├── 📄 Environment & Documentation
│   ├── .env.example                 # Environment variables template
│   ├── .gitignore                   # Git ignore rules
│   ├── README.md                    # Main documentation
│   ├── DEVELOPMENT.md               # Development guide
│   ├── DEPLOYMENT.md                # Deployment guide
│   ├── THIS_FILE.md                 # This structure overview
│
├── 📄 Firebase Configuration
│   ├── firebase.json                # Firebase CLI config
│   ├── firestore.rules              # Firestore security rules
│   └── firestore.indexes.json       # Firestore indexes
│
├── 🔧 Middleware
│   └── middleware.ts                # Route protection middleware
│
├── 📱 App Directory (Next.js App Router)
│   ├── layout.tsx                   # Root layout
│   ├── page.tsx                     # Home/landing page
│   ├── globals.css                  # Global styles
│   │
│   ├── 🔐 auth/
│   │   ├── layout.tsx              # Auth page wrapper
│   │   └── page.tsx                # Login/signup router
│   │
│   ├── 📊 dashboard/
│   │   ├── layout.tsx              # Dashboard layout (navigation)
│   │   └── page.tsx                # Dashboard home
│   │
│   ├── 💬 chat/
│   │   ├── layout.tsx              # Chat layout
│   │   └── page.tsx                # Chat interface
│   │
│   ├── ⚙️ settings/
│   │   └── page.tsx                # User settings
│   │
│   └── 🌐 api/ (Backend)
│       ├── ai/
│       │   └── route.ts            # ★ ONLY AI endpoint (secured)
│       └── auth/
│           └── route.ts            # Token verification endpoint
│
├── 🎨 Components
│   ├── ui/
│   │   ├── Button.tsx              # Reusable button
│   │   └── Input.tsx               # Reusable input field
│   │
│   ├── Chat/
│   │   ├── ChatPanel.tsx           # Main chat display & input
│   │   └── ChatHistory.tsx         # Session list sidebar
│   │
│   └── Auth/
│       ├── LoginForm.tsx           # Login form
│       └── SignupForm.tsx          # Signup form
│
├── 🪝 Hooks
│   ├── useAuth.ts                  # Auth state management
│   ├── useChat.ts                  # Chat state management
│   └── useVoiceInput.ts            # Web Speech API hook
│
├── 📚 Library / Business Logic
│   ├── firebase/
│   │   ├── client.ts               # Firebase Client SDK init
│   │   ├── admin.ts                # Firebase Admin SDK init
│   │   ├── auth.ts                 # Auth utilities
│   │   └── types.ts                # Firebase type definitions
│   │
│   ├── ai/
│   │   ├── vertex.ts               # Vertex AI client init
│   │   └── prompts.ts              # AI prompt templates
│   │
│   ├── db/
│   │   ├── firestore.ts            # Client-side DB operations
│   │   └── queries.ts              # Admin-side DB operations
│   │
│   └── utils/
│       ├── validation.ts           # Input validation
│       ├── errors.ts               # Error handling
│       ├── rateLimit.ts            # Rate limiting
│       └── format.ts               # String formatting
│
├── 🏷️ Types
│   └── index.ts                    # Global TypeScript definitions
│
├── 🧪 Tests
│   ├── utils/
│   │   └── chat.test.ts            # Chat utility tests
│   └── components/
│       └── Button.test.tsx         # Component tests
│
└── 📦 Public Assets
    └── public/                      # Static files (favicon, etc.)
```

## 📊 Statistics

- **Total Files:** 45+
- **Configuration Files:** 12
- **React Components:** 6
- **Custom Hooks:** 3
- **API Routes:** 2
- **Type Definitions:** 45+ interfaces
- **Utility Functions:** 20+
- **Lines of Code:** ~3,500 (starter boilerplate)

## 🎯 Key Features by File

### Authentication
- `app/auth/page.tsx` - Login/signup UI
- `components/Auth/LoginForm.tsx` - Login form
- `components/Auth/SignupForm.tsx` - Signup form
- `lib/firebase/auth.ts` - Auth utilities
- `app/api/auth/route.ts` - Token verification

### Chat
- `app/chat/page.tsx` - Chat interface
- `components/Chat/ChatPanel.tsx` - Message display & input
- `components/Chat/ChatHistory.tsx` - Session management
- `hooks/useChat.ts` - Chat state management
- `lib/db/firestore.ts` - Client Firestore operations
- `lib/db/queries.ts` - Admin Firestore operations

### AI Integration
- `app/api/ai/route.ts` - ★ AI endpoint (only place to call AI)
- `lib/ai/vertex.ts` - Vertex AI client setup
- `lib/ai/prompts.ts` - Prompt management

### UI Components
- `components/ui/Button.tsx` - Reusable button
- `components/ui/Input.tsx` - Reusable input
- (Extensible for more UI components)

### Utilities
- `lib/utils/validation.ts` - Input validation
- `lib/utils/errors.ts` - Error handling
- `lib/utils/rateLimit.ts` - Rate limiting
- `lib/utils/format.ts` - String formatting

## 🔐 Security Files

- `firestore.rules` - Firestore security rules
- `middleware.ts` - Route protection middleware
- `app/api/ai/route.ts` - Token verification

## 📝 Documentation Files

- `README.md` - Setup instructions
- `DEVELOPMENT.md` - Development guide
- `DEPLOYMENT.md` - Deployment guide
- `THIS_FILE.md` - Structure overview

## 🚀 Getting Started

1. **Install:** `npm install`
2. **Configure:** Copy `.env.example` → `.env.local`, fill values
3. **Develop:** `npm run dev`
4. **Test:** `npm test`
5. **Build:** `npm run build`
6. **Deploy:** Follow `DEPLOYMENT.md`

## 📋 Naming Conventions

### Directories
- `app/` - Next.js pages & routes
- `components/` - React components
- `lib/` - Business logic
- `hooks/` - Custom React hooks
- `types/` - TypeScript definitions
- `public/` - Static assets

### Files
- `.ts` - TypeScript (no React)
- `.tsx` - TypeScript with React JSX
- `*.test.ts(x)` - Test files
- `.example` - Template files

### Variables
- `camelCase` - Variables, functions
- `PascalCase` - Components, classes, types
- `UPPER_SNAKE_CASE` - Constants

## 🔄 Data Flow

```
User Input
    ↓
React Component (useAuth, useChat hooks)
    ↓
State Update (via hook)
    ↓
Component Re-render
    ↓
Optional: API Call to /api/ai or /api/auth
    ↓
Server-side Processing
    ↓
Firebase/Vertex AI Operations
    ↓
Response back to Client
    ↓
Hook Updates State
    ↓
Component Re-renders with new data
```

## 🛡️ Architecture Principles

1. **Separation of Concerns**
   - UI in components/
   - Logic in lib/
   - Data in lib/db/
   - AI in lib/ai/

2. **Never Mix SDKs**
   - Client SDK in components/hooks only
   - Admin SDK in API routes only

3. **Type Safety**
   - All data typed
   - Interfaces in types/ and lib/firebase/types.ts
   - Strict mode enabled

4. **Error Handling**
   - Try-catch in async operations
   - User-friendly error messages
   - Server logging of errors

5. **Security**
   - No secrets in client code
   - Admin SDK for sensitive operations
   - Firestore rules for data access
   - Route middleware for protection

## 📦 Extensibility

Easy to add:
- ✅ New UI components in `components/`
- ✅ New Firebase collections in `lib/db/`
- ✅ New API routes in `app/api/`
- ✅ New hooks in `hooks/`
- ✅ New utilities in `lib/utils/`
- ✅ New pages in `app/`

## 🧹 Clean Code Practices

- ✅ DRY (Don't Repeat Yourself)
- ✅ SOLID principles
- ✅ Type safety
- ✅ Error handling
- ✅ Async/await patterns
- ✅ Clear naming
- ✅ Modular structure
- ✅ Comments for complex logic

## 🎓 Learning Path

1. Start with `README.md` for setup
2. Read `DEVELOPMENT.md` for architecture
3. Explore `app/` for page structure
4. Check `components/` for UI patterns
5. Review `lib/` for business logic
6. Look at `hooks/` for state management

## 📞 Support

For questions about the structure:
1. Check `DEVELOPMENT.md` - Architecture guide
2. Read JSDoc comments in files
3. Review similar implementations
