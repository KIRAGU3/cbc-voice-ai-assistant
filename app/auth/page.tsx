/**
 * Auth Page - Login/Signup Router
 * Composition layer - uses hooks to manage form state
 */

"use client";

import { useState } from "react";
import { useLogin } from "@/hooks/useLogin";
import { useSignup } from "@/hooks/useSignup";
import { LoginForm } from "@/components/Auth/LoginForm";
import { SignupForm } from "@/components/Auth/SignupForm";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  // Get form logic from hooks
  const login = useLogin();
  const signup = useSignup();

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-brand-primary mb-2">
          {isLogin ? "Sign In" : "Create Account"}
        </h1>
        <p className="text-gray-600">
          {isLogin
            ? "Welcome back to CBC Voice AI"
            : "Join CBC Voice AI Today"}
        </p>
      </div>

      {isLogin ? (
        <LoginForm
          email={login.state.email}
          password={login.state.password}
          error={login.state.error}
          loading={login.state.loading}
          onEmailChange={login.setEmail}
          onPasswordChange={login.setPassword}
          onSubmit={login.submit}
        />
      ) : (
        <SignupForm
          email={signup.state.email}
          password={signup.state.password}
          displayName={signup.state.displayName}
          error={signup.state.error}
          loading={signup.state.loading}
          onEmailChange={signup.setEmail}
          onPasswordChange={signup.setPassword}
          onDisplayNameChange={signup.setDisplayName}
          onSubmit={signup.submit}
        />
      )}

      <div className="text-center pt-4">
        <p className="text-gray-600 text-sm">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="font-medium text-brand-primary hover:underline"
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
}
