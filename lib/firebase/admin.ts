import * as admin from "firebase-admin";

/**
 * Firebase Admin SDK Configuration
 * IMPORTANT: Only use this in API routes and server-side code
 * Do NOT expose this in Client-side code
 */

let adminApp: admin.app.App;

// Initialize Admin SDK only once
if (!admin.apps.length) {
  // Using service account from environment
  const serviceAccount = {
    projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
    privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
  };

  adminApp = admin.initializeApp({
    credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
  });
} else {
  adminApp = admin.app();
}

export const adminAuth = admin.auth(adminApp);
export const adminFirestore = admin.firestore(adminApp);

export default adminApp;
