/**
 * Custom Hooks - useAuth
 * Manage authentication state and operations
 */

"use client";

import { useEffect, useState } from "react";
import { User } from "firebase/auth";
import { subscribeToAuthState } from "@/lib/firebase/auth";
import { getUserProfile } from "@/lib/db/firestore";
import { UserProfile } from "@/lib/firebase/types";
import { AuthContextType } from "@/types/index";

export function useAuth(): AuthContextType {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToAuthState(async (authUser) => {
      try {
        setUser(authUser);

        if (authUser) {
          // Fetch user profile from Firestore
          const profile = await getUserProfile(authUser.uid);
          setUserProfile(profile);
        } else {
          setUserProfile(null);
        }

        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Authentication error");
        console.error("Auth error:", err);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return { user, userProfile, loading, error };
}
