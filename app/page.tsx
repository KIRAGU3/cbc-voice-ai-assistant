/**
 * Root Page (Landing/Home)
 */

"use client";

import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function Home() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Loading...</p>
      </div>
    );
  }

  if (user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-primary to-brand-secondary">
        <nav className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-brand-primary">
              CBC Voice AI
            </h1>
            <Link href="/dashboard">
              <Button>Go to Dashboard</Button>
            </Link>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center text-white">
            <h2 className="text-4xl font-bold mb-4">
              Welcome, {user.displayName || user.email}
            </h2>
            <p className="text-xl mb-8">
              Your AI-powered assistant is ready to help
            </p>
            <Link href="/chat">
              <Button variant="secondary" size="lg">
                Start Chat
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-primary to-brand-secondary">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-brand-primary">
            CBC Voice AI
          </h1>
          <div className="space-x-4">
            <Link href="/auth/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth/signup">
              <Button variant="primary">Sign Up</Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-white">
        <h2 className="text-5xl font-bold mb-6">
          Voice-Powered AI Assistant
        </h2>
        <p className="text-xl mb-12 max-w-2xl mx-auto">
          Chat with our intelligent AI using voice or text. Get instant answers,
          assistance, and support.
        </p>
        <div className="space-x-4">
          <Link href="/auth/signup">
            <Button variant="secondary" size="lg">
              Get Started Free
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
