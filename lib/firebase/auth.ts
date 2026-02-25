import { User, onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./client";

/**
 * Firebase Authentication Utilities
 * Client-side auth helpers
 */

/**
 * Subscribe to authentication state changes
 */
export function subscribeToAuthState(
  callback: (user: User | null) => void
): () => void {
  return onAuthStateChanged(auth, callback);
}

/**
 * Sign out current user
 */
export async function signOutUser(): Promise<void> {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Sign out error:", error);
    throw error;
  }
}

/**
 * Get current user
 */
export function getCurrentUser(): User | null {
  return auth.currentUser;
}
