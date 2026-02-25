/**
 * Custom Hook - useSignup
 * Handles signup form logic (Business Logic Layer)
 * ONLY exported here - NOT in components
 */

"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { createUserProfile } from "@/lib/db/firestore";
import { isValidEmail, isStrongPassword } from "@/lib/utils/validation";

export interface SignupState {
  email: string;
  password: string;
  displayName: string;
  error: string | null;
  loading: boolean;
}

export interface UseSignupReturn {
  state: SignupState;
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setDisplayName: (name: string) => void;
  submit: () => Promise<void>;
  clearError: () => void;
}

/**
 * Custom hook for signup form management
 * Separates form logic from UI component
 */
export function useSignup(): UseSignupReturn {
  const [state, setState] = useState<SignupState>({
    email: "",
    password: "",
    displayName: "",
    error: null,
    loading: false,
  });

  const setEmail = (email: string) => {
    setState((prev) => ({ ...prev, email }));
  };

  const setPassword = (password: string) => {
    setState((prev) => ({ ...prev, password }));
  };

  const setDisplayName = (displayName: string) => {
    setState((prev) => ({ ...prev, displayName }));
  };

  const clearError = () => {
    setState((prev) => ({ ...prev, error: null }));
  };

  const validate = (): string | null => {
    if (!state.email || !state.password || !state.displayName) {
      return "All fields are required";
    }
    if (!isValidEmail(state.email)) {
      return "Please enter a valid email address";
    }
    if (!isStrongPassword(state.password)) {
      return "Password must be at least 8 characters with uppercase, lowercase, and number";
    }
    if (state.displayName.trim().length < 2) {
      return "Display name must be at least 2 characters";
    }
    return null;
  };

  const submit = async (): Promise<void> => {
    clearError();

    // Validate
    const validationError = validate();
    if (validationError) {
      setState((prev) => ({ ...prev, error: validationError }));
      return;
    }

    setState((prev) => ({ ...prev, loading: true }));

    try {
      // Create auth user
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        state.email,
        state.password
      );
      const user = userCredential.user;

      // Update profile
      await updateProfile(user, { displayName: state.displayName });

      // Create user profile in Firestore
      await createUserProfile(user.uid, {
        email: state.email,
        displayName: state.displayName,
        photoURL: undefined,
      });

      // Navigation handled by useAuth hook or middleware
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Signup failed";
      setState((prev) => ({ ...prev, error: errorMessage }));
      console.error("Signup error:", err);
    } finally {
      setState((prev) => ({ ...prev, loading: false }));
    }
  };

  return {
    state,
    setEmail,
    setPassword,
    setDisplayName,
    submit,
    clearError,
  };
}
