# Quick Start Guide - CBC Voice AI

Get up and running in 10 minutes! ⚡

## 1️⃣ Prerequisites (2 min)

```bash
# Verify you have Node.js 18+ LTS
node --version  # Should be v18.x or higher
npm --version   # Should be 9.x or higher

# Have ready:
- Firebase project credentials
- Google Cloud / Vertex AI credentials
```

## 2️⃣ Clone & Install (2 min)

```bash
# Navigate to project
cd cbc-voice-ai

# Install dependencies
npm install

# This should take 1-2 minutes
```

## 3️⃣ Configure Environment (3 min)

```bash
# Copy template
cp .env.example .env.local

# Edit .env.local with your credentials:
# NEXT_PUBLIC_FIREBASE_API_KEY=xxx
# NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx
# ... (fill in all variables marked in .env.example)

# Firebase Admin (get from serviceAccountKey.json):
# FIREBASE_ADMIN_PRIVATE_KEY=xxx
# ... etc
```

**Quick Reference Environment Variables:**

```env
# Firebase Client (Public - OK to expose)
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID

# Firebase Admin (Private - Server-side only)
FIREBASE_ADMIN_PROJECT_ID
FIREBASE_ADMIN_PRIVATE_KEY
FIREBASE_ADMIN_CLIENT_EMAIL

# Vertex AI (Private - Server-side only)
VERTEX_AI_PROJECT_ID
VERTEX_AI_LOCATION=us-central1
VERTEX_AI_MODEL_ID=gemini-1.5-pro

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

## 4️⃣ Start Development Server (1 min)

```bash
npm run dev

# Open http://localhost:3000 in your browser
```

✅ You should see the CBC Voice AI landing page!

## 🎯 Key Endpoints to Test

After starting the dev server:

| Endpoint | Action |
|----------|--------|
| `http://localhost:3000` | Home page |
| `http://localhost:3000/auth` | Login/Signup |
| `http://localhost:3000/dashboard` | Dashboard (needs login) |
| `http://localhost:3000/chat` | Chat interface (needs login) |
| `http://localhost:3000/settings` | User settings (needs login) |

## 🔑 First Time Setup

### 1. Create Test Account

1. Go to `http://localhost:3000/auth`
2. Click "Don't have an account? Sign Up"
3. Enter:
   - Email: `test@example.com`
   - Password: `TestPassword123` (must have uppercase, lowercase, number)
   - Name: `Test User`
4. Click "Create Account"
5. You should be logged in and redirected to dashboard

### 2. Test Chat

1. Click "Chat" in navigation
2. You should see a chat interface
3. The system will auto-create first chat session
4. Try typing a message and clicking "Send"

### 3. Verify Firestore

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Go to Firestore Database
4. You should see:
   - `users/` collection (with your test user)
   - `chatSessions/` collection (with your chat)

## 📝 Common Issues & Quick Fixes

### ❌ "Cannot find module @/lib/firebase/client"
```bash
# Ensure TypeScript paths are set up
npm run build
npm run dev
```

### ❌ "Firebase not initialized"
```bash
# Check .env.local has all NEXT_PUBLIC_FIREBASE_* variables
echo $NEXT_PUBLIC_FIREBASE_API_KEY
```

### ❌ "Firestore permission denied"
```bash
# Firebase rules are too restrictive
# go firebase.rules and redeploy:
firebase deploy --only firestore:rules
```

### ❌ "Vertex AI credentials error"
```bash
# Check VERTEX_AI_PROJECT_ID is set correctly
echo $VERTEX_AI_PROJECT_ID

# Verify API is enabled in GCP Console
# Go to: APIs & Services → Enabled APIs → Search "Vertex AI"
```

### ❌ "Port 3000 already in use"
```bash
# Use different port
npm run dev -- -p 3001
# Then visit http://localhost:3001
```

## 🛠️ Common Operations

### Check TypeScript
```bash
npm run type-check
```

### Run Linter
```bash
npm run lint
```

### Run Tests
```bash
npm test
npm test -- --watch  # Watch mode
npm test -- --coverage  # Coverage report
```

### Build for Production
```bash
npm run build
npm start  # Run production build locally
```

## 📱 Project Structure (Quick Reference)

```
cbc-voice-ai/
├── app/              # Pages & routes
│   ├── page.tsx      # Home
│   ├── auth/         # Login/signup
│   ├── dashboard/    # Dashboard
│   ├── chat/         # Chat interface
│   ├── settings/     # Settings
│   └── api/          # Backend APIs
├── components/       # React components
│   ├── ui/           # Button, Input, etc.
│   ├── Chat/         # Chat components
│   └── Auth/         # Auth components
├── lib/              # Business logic
│   ├── firebase/     # Firebase setup
│   ├── ai/           # AI integration
│   ├── db/           # Database operations
│   └── utils/        # Utilities
├── hooks/            # Custom hooks
│   ├── useAuth.ts    # Auth hook
│   ├── useChat.ts    # Chat hook
│   └── useVoiceInput.ts  # Voice input hook
└── types/            # TypeScript types
```

## 🚀 Next Steps After Quick Start

1. **Explore Code Structure:**
   - Read [DEVELOPMENT.md](DEVELOPMENT.md) for architecture
   - Follow folder structure in [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

2. **Customize:**
   - Change colors in `tailwind.config.ts`
   - Modify prompts in `lib/ai/prompts.ts`
   - Add new components in `components/`

3. **Extend Features:**
   - Add voice synthesis in `useVoiceInput` hook
   - Implement conversation export
   - Add user preferences storage

4. **Deploy:**
   - Follow [DEPLOYMENT.md](DEPLOYMENT.md) for Vercel/Firebase setup
   - Configure custom domain
   - Set up monitoring

## 📚 Documentation Quick Links

| Document | Purpose |
|----------|---------|
| [README.md](README.md) | Setup & API docs |
| [DEVELOPMENT.md](DEVELOPMENT.md) | Architecture & patterns |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Production deployment |
| [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) | File structure overview |
| [THIS_FILE](QUICK_START.md) | Quick start guide |

## 🆘 Need Help?

1. **TypeScript Error?** → `npm run type-check`
2. **Build Error?** → Remove `.next`, try `npm run build` again
3. **Firebase Error?** → Check credentials in `.env.local`
4. **API Error?** → Check browser console & server logs
5. **Still stuck?** → Check [DEVELOPMENT.md](DEVELOPMENT.md) troubleshooting

## ✨ Congratulations! 🎉

You now have a production-ready Next.js 15 + Firebase + Vertex AI application running locally!

Next: Customize it, test it, and deploy it! 🚀

---

**Questions?** Read [DEVELOPMENT.md](DEVELOPMENT.md) or [README.md](README.md)
