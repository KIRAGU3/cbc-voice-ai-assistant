# Deployment Guide - CBC Voice AI

## 🚀 Production Deployment

### Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Firebase security rules deployed
- [ ] Firestore indexes created
- [ ] Rate limiting implemented
- [ ] Error logging setup
- [ ] Type checking passes: `npm run type-check`
- [ ] Tests pass: `npm test`
- [ ] Linting passes: `npm run lint`
- [ ] Build succeeds: `npm run build`

## 📦 Build Optimization

### 1. Verify Build Size

```bash
npm run build

# Check next/image, next/dynamic for optimization opportunities
npm install -D @next/bundle-analyzer

# Analyze bundle (add to next.config.ts):
# const withBundleAnalyzer = require('@next/bundle-analyzer')({
#   enabled: process.env.ANALYZE === 'true',
# })
# export default withBundleAnalyzer(nextConfig)

ANALYZE=true npm run build
```

### 2. Production Environment

Create `.env.production`:

```bash
# Same as .env.local but for production
NEXT_PUBLIC_FIREBASE_API_KEY=prod_firebase_api_key
# ... etc
```

## 🔷 Vercel Deployment

### 1. Connect Repository

```bash
npm install -g vercel
vercel login
vercel link
```

### 2. Configure Environment

In Vercel Dashboard:
1. Settings → Environment Variables
2. Add all variables from `.env.example`
3. Set `NODE_ENV=production`

### 3. Deploy

```bash
# Automatic: Push to main branch triggers deployment
git push origin main

# Manual:
vercel --prod
```

### 4. Verify Deployment

- [ ] All pages load
- [ ] Authentication works
- [ ] Chat endpoint responds
- [ ] No console errors
- [ ] Environment variables set correctly

## 🔥 Firebase Hosting Deployment

### 1. Initialize Firebase Hosting

```bash
firebase init hosting
# Choose: "your-project" > use build directory > overwrite index.html? (Yes)
```

### 2. Build Next.js

```bash
npm run build
# Creates .next/ directory with exported site
```

### 3. Deploy

```bash
firebase deploy --only hosting

# Or everything:
firebase deploy
```

### 4. Configure Custom Domain

```bash
firebase hosting:channel:deploy preview
# Then connect custom domain in Firebase console
```

## 📊 Monitoring & Logging

### 1. Set Up Google Cloud Logging

```bash
# Install Google Cloud Logging client
npm install @google-cloud/logging

# Add to lib/logging.ts
```

### 2. Monitor Vertex AI Usage

```
Google Cloud Console
  ↓
Vertex AI → Dashboard → Usage
```

### 3. Firebase Analytics

```
Firebase Console
  ↓
Analytics → Dashboard
```

## 💰 Cost Optimization

### Firestore
- Use indexes efficiently
- Implement pagination
- Cache reads where possible
- Monitor billing

### Vertex AI
- Rate limit API calls
- Cache AI responses
- Monitor token usage
- Consider model selection (cheaper alternatives)

### Vercel
- Use Functions suitably (not for everything)
- Optimize bundle size
- Use ISR (Incremental Static Regeneration)

## 🔒 Security in Production

### 1. Security Headers

Add to `next.config.ts`:

```typescript
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-XSS-Protection', value: '1; mode=block' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    },
  ];
}
```

### 2. Content Security Policy

```typescript
{
  key: 'Content-Security-Policy',
  value: "default-src 'self'; script-src 'self' 'unsafe-inline'",
}
```

### 3. CORS Configuration

```typescript
// app/api/middleware
const ALLOWED_ORIGINS = [
  'https://cbc-voice-ai.vercel.app',
  'https://yourdomain.com',
];
```

### 4. Rate Limiting

Already implemented in `lib/utils/rateLimit.ts`

```typescript
// Use in API routes
if (!checkRateLimit(userId, 100, 3600000)) {
  return NextResponse.json(
    { error: 'Rate limit exceeded' },
    { status: 429 }
  );
}
```

## 🐛 Troubleshooting

### Build Fails

```bash
# Clear cache
rm -rf .next
npm run build

# Check for TypeScript errors
npm run type-check

# Check for missing dependencies
npm install
```

### Environment Variables Not Working

```bash
# Verify in Vercel dashboard
vercel env ls

# Local development: ensure .env.local exists
cp .env.example .env.local
# Fill in values

# Check variables are used correctly
# NEXT_PUBLIC_* = exposed to client
# Others = server-side only
```

### Firebase Auth Issues

```bash
# Verify firebase.json
firebase init
firebase deploy

# Check auth rules in Console
```

### Vertex AI Rate Limiting

```bash
# Check quota in GCP Console
# Increase if needed (takes time)
```

## 📈 Performance Metrics

Target metrics:

- **FCP** (First Contentful Paint): < 2s
- **LCP** (Largest Contentful Paint): < 2.5s
- **CLS** (Cumulative Layout Shift): < 0.1
- **API Response Time**: < 200ms
- **AI Response Time**: < 5s

### Monitor Using

```typescript
// In app/page.tsx
export const metadata: Metadata = {
  title: 'CBC Voice AI',
};

// Automatic Core Web Vitals reporting
```

## 🔄 Continuous Integration/Deployment

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run type-check
      - run: npm test
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## 📝 Rollback Procedure

### Vercel

1. Go to Deployments
2. Click on previous stable deployment
3. Click "Promote to Production"

### Firebase

```bash
firebase deploy --only firestore:rules

# Revert if needed by deploying previous rules file
```

## 🎊 Go Live Checklist

- [ ] Domain configured
- [ ] SSL/HTTPS enabled
- [ ] Monitoring setup
- [ ] Alerting configured
- [ ] Support channels ready
- [ ] Documentation updated
- [ ] Team notified
- [ ] Backup created
- [ ] Rollback plan ready
- [ ] Performance verified

## 📞 Support & Escalation

**Issues:** GitHub Issues
**Alerts:** Slack/Email notifications
**On-Call:** [Team rotation]
**Escalation:** Contact dev lead

## 🔗 Useful Links

- [Vercel Docs](https://vercel.com/docs)
- [Firebase Hosting Docs](https://firebase.google.com/docs/hosting)
- [Google Cloud Console](https://console.cloud.google.com)
- [Firebase Console](https://console.firebase.google.com)
- [Next.js Deployment](https://nextjs.org/docs/app/building-your-application/deploying)
