# CBC Voice AI Assistant

Production-ready Next.js 15 (App Router) application with Firebase authentication, Firestore database, and Google Vertex AI integration.

## 🏗️ Architecture Overview

```
├── app/                          # Next.js App Router pages & layouts
│   ├── (admin)/                 # Admin routes group
│   ├── api/                     # API routes (backend)
│   │   └── ai/route.ts          # ONLY AI endpoint (secured)
│   ├── auth/                    # Authentication pages
│   ├── dashboard/               # Dashboard
│   ├── chat/                    # Chat interface
│   └── settings/                # User settings
├── components/                   # Reusable React components
│   ├── ui/                      # Base UI components (Button, Input, etc.)
│   ├── Chat/                    # Chat-specific components
│   └── Auth/                    # Auth-specific components
├── lib/                         # Business logic & utilities
│   ├── firebase/                # Firebase SDK setup
│   │   ├── client.ts            # Client SDK initialization
│   │   ├── admin.ts             # Admin SDK initialization
│   │   └── auth.ts              # Auth utilities
│   ├── ai/                      # AI integration
│   │   ├── vertex.ts            # Vertex AI setup
│   │   └── prompts.ts           # Prompt templates
│   └── db/                      # Database operations
│       ├── firestore.ts         # Client-side DB operations
│       └── queries.ts           # Admin-side DB operations
├── hooks/                       # Custom React hooks
│   ├── useAuth.ts               # Auth context hook
│   ├── useChat.ts               # Chat state management
│   └── useVoiceInput.ts         # Web Speech API
├── types/                       # TypeScript definitions
│   └── index.ts                 # Global types
├── public/                      # Static assets
├── middleware.ts                # Route protection middleware
├── firestore.rules              # Firestore security rules
└── .env.example                 # Environment variables template
```

## 🔐 Security Features

### Separation of Concerns
- **Client SDK** (`lib/firebase/client.ts`): Frontend authentication & read operations
- **Admin SDK** (`lib/firebase/admin.ts`): Server-side operations only (API routes)
- **AI Endpoint** (`app/api/ai/route.ts`): Only place where Vertex AI is called

### Authentication & Authorization
- Firebase Authentication for user identity
- Token verification in API routes
- Firestore security rules for data access
- Middleware for protected routes

### Environment Variables
- Public config with `NEXT_PUBLIC_` prefix
- Private keys never exposed to client
- Service account credentials server-side only

## 📋 Setup Instructions

### 1. Prerequisites
- Node.js 18+ LTS
- Firebase project
- Google Cloud project with Vertex AI enabled
- npm or yarn package manager

### 2. Clone & Install

```bash
# Clone repository
git clone <repo-url>
cd cbc-voice-ai

# Install dependencies
npm install
```

### 3. Firebase Setup

#### Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create new project: "CBC Voice AI"
3. Enable authentication (Email/Password)
4. Create Firestore database (Test mode for development)
5. Generate service account key:
   - Project Settings → Service Accounts → Generate new private key
   - Save as `serviceAccountKey.json`

#### Environment Variables

```bash
# Copy template
cp .env.example .env.local

# Edit .env.local with your Firebase credentials
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Admin SDK (from serviceAccountKey.json)
FIREBASE_ADMIN_SDK_KEY=/path/to/serviceAccountKey.json
FIREBASE_ADMIN_PROJECT_ID=your_project_id
FIREBASE_ADMIN_PRIVATE_KEY=your_private_key
FIREBASE_ADMIN_CLIENT_EMAIL=your_service_account_email
```

### 4. Google Vertex AI Setup

#### Enable Vertex AI
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Enable "Vertex AI API"
3. Set up authentication for Application Default Credentials

#### Environment Variables

```bash
# Add to .env.local
VERTEX_AI_PROJECT_ID=your_gcp_project_id
VERTEX_AI_LOCATION=us-central1
VERTEX_AI_MODEL_ID=gemini-1.5-pro
```

### 5. Deploy Firestore Rules

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Deploy rules
firebase deploy --only firestore:rules
```

### 6. Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard
```

### Deploy to Firebase Hosting

```bash
# Build
npm run build

# Deploy
firebase deploy
```

## 📁 Database Schema

### Users Collection
```typescript
users/{userId}
├── uid: string
├── email: string
├── displayName: string
├── photoURL?: string
├── createdAt: Date
└── updatedAt: Date
```

### Chat Sessions Collection
```typescript
chatSessions/{sessionId}
├── userId: string
├── title: string
├── createdAt: Date
├── updatedAt: Date
├── lastMessage?: string
├── messageCount: number
└── messages/{messageId}
    ├── userId: string
    ├── role: 'user' | 'assistant'
    ├── content: string
    └── createdAt: Date
```

## 🔗 API Endpoints

### POST `/api/ai`
Send message and get AI response.

**Headers:**
```
Authorization: Bearer {firebaseIdToken}
Content-Type: application/json
```

**Request Body:**
```json
{
  "sessionId": "session-123",
  "userId": "user-456",
  "userMessage": "Hello, how can I help?",
  "messages": []
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "content": "AI response here...",
    "role": "assistant",
    "timestamp": "2024-01-01T00:00:00Z"
  },
  "status": 200
}
```

## 🎯 Key Features Implemented

- ✅ Firebase Authentication (Email/Password)
- ✅ Firestore Real-time Database
- ✅ Google Vertex AI Integration
- ✅ Web Speech API for voice input
- ✅ Chat history and session management
- ✅ User profiles and settings
- ✅ Protected routes with middleware
- ✅ Type-safe with TypeScript
- ✅ Tailwind CSS styling
- ✅ Clean architecture with separation of concerns

## 📦 Dependencies

- **Frontend:** Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend:** Firebase Admin SDK, @google-cloud/vertexai
- **Auth:** Firebase Authentication
- **Database:** Firestore
- **AI:** Google Vertex AI

## 🛠️ Development Workflow

### Adding New Features

1. **Create Types** in `types/index.ts`
2. **Add Database Operations** in `lib/db/firestore.ts` (client) or `lib/db/queries.ts` (admin)
3. **Create Components** in `components/` following the folder structure
4. **Build Custom Hooks** in `hooks/`
5. **Create Pages** in `app/`
6. **Add API Routes** in `app/api/` (use admin SDK for sensitive operations)

### Code Style

- Use TypeScript everywhere
- Follow functional components with hooks
- Async/await for async operations
- Proper error handling
- JSDoc comments for public functions

## 📝 License

This project is built for CBC and follows their licensing terms.

## 🤝 Support

For issues or questions:
1. Check the docs
2. Review similar implementations
3. Check error logs
4. Contact the development team

## 🔍 Security Checklist

- [ ] All environment variables set correctly
- [ ] Firebase rules deployed
- [ ] Admin SDK only in API routes
- [ ] Client SDK only in components
- [ ] AI called only from `/api/ai`
- [ ] Middleware protecting routes
- [ ] No sensitive data in client bundle
- [ ] CORS properly configured
- [ ] Rate limiting on API routes
- [ ] Input validation on all endpoints

## 🚀 Next Steps

1. Implement rate limiting on AI endpoint
2. Add conversation analytics
3. Implement user feedback system
4. Add conversation export (PDF/JSON)
5. Multi-language support
6. Custom voice synthesis
7. Integration with external APIs
8. Admin dashboard for analytics
