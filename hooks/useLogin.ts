/**
 * Custom Hook - useLogin
 * Handles login form logic (Business Logic Layer)
 * ONLY exported here - NOT in components
 */

"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { isValidEmail } from "@/lib/utils/validation";

export interface LoginState {
  email: string;
  password: string;
  error: string | null;
  loading: boolean;
}

export interface UseLoginReturn {
  state: LoginState;
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  submit: () => Promise<void>;
  clearError: () => void;
}

/**
 * Custom hook for login form management
 * Separates form logic from UI component
 */
export function useLogin(): UseLoginReturn {
  const [state, setState] = useState<LoginState>({
    email: "",
    password: "",
    error: null,
    loading: false,
  });

  const setEmail = (email: string) => {
    setState((prev) => ({ ...prev, email }));
  };

  const setPassword = (password: string) => {
    setState((prev) => ({ ...prev, password }));
  };

  const clearError = () => {
    setState((prev) => ({ ...prev, error: null }));
  };

  const validate = (): string | null => {
    if (!state.email || !state.password) {
      return "Email and password are required";
    }
    if (!isValidEmail(state.email)) {
      return "Please enter a valid email address";
    }
    if (state.password.length < 6) {
      return "Password must be at least 6 characters";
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
      await signInWithEmailAndPassword(auth, state.email, state.password);
      // Navigation handled by useAuth hook or middleware
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Login failed";
      setState((prev) => ({ ...prev, error: errorMessage }));
      console.error("Login error:", err);
    } finally {
      setState((prev) => ({ ...prev, loading: false }));
    }
  };

  return {
    state,
    setEmail,
    setPassword,
    submit,
    clearError,
  };
}
