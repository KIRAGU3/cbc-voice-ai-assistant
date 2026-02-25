/**
 * Signup Form Component
 * PURE UI COMPONENT - No business logic
 * All signup logic handled by parent via useSignup hook
 */

"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface SignupFormProps {
  email: string;
  password: string;
  displayName: string;
  error: string | null;
  loading: boolean;
  onEmailChange: (email: string) => void;
  onPasswordChange: (password: string) => void;
  onDisplayNameChange: (name: string) => void;
  onSubmit: () => Promise<void>;
}

/**
 * Pure UI component - receives all state via props
 * No Firebase auth logic here - all in useSignup hook
 */
export function SignupForm({
  email,
  password,
  displayName,
  error,
  loading,
  onEmailChange,
  onPasswordChange,
  onDisplayNameChange,
  onSubmit,
}: SignupFormProps) {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Full Name"
        type="text"
        value={displayName}
        onChange={(e) => onDisplayNameChange(e.target.value)}
        placeholder="John Doe"
        required
        disabled={loading}
      />

      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => onEmailChange(e.target.value)}
        placeholder="your@email.com"
        required
        disabled={loading}
      />

      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(e) => onPasswordChange(e.target.value)}
        placeholder="••••••••"
        required
        disabled={loading}
      />

      {error && (
        <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          <p className="text-sm">{error}</p>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={loading}
        className="w-full"
        disabled={loading}
      >
        Create Account
      </Button>
    </form>
  );
}
