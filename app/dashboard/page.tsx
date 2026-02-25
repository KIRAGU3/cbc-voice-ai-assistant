/**
 * Dashboard Page
 */

"use client";

import { useAuth } from "@/hooks/useAuth";

export default function DashboardPage() {
  const { user, userProfile } = useAuth();

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-3xl font-bold text-brand-primary mb-4">
          Dashboard
        </h1>
        <div className="space-y-4">
          <div>
            <p className="text-gray-600 font-medium">Welcome,</p>
            <p className="text-2xl font-bold">
              {userProfile?.displayName || user?.email}
            </p>
          </div>
          {userProfile?.email && (
            <div>
              <p className="text-gray-600 font-medium">Email</p>
              <p>{userProfile.email}</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-brand-primary mb-2">Chat</h3>
          <p className="text-gray-600 mb-4">
            Start a conversation with your AI assistant
          </p>
          <a
            href="/chat"
            className="text-brand-primary hover:underline font-medium"
          >
            Go to Chat →
          </a>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-brand-primary mb-2">Settings</h3>
          <p className="text-gray-600 mb-4">
            Manage your preferences and account settings
          </p>
          <a
            href="/settings"
            className="text-brand-primary hover:underline font-medium"
          >
            Go to Settings →
          </a>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-brand-primary mb-2">Help</h3>
          <p className="text-gray-600 mb-4">
            Learn how to use CBC Voice AI Assistant
          </p>
          <a
            href="#"
            className="text-brand-primary hover:underline font-medium"
          >
            View Help →
          </a>
        </div>
      </div>
    </div>
  );
}
