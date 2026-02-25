/**
 * Settings Page
 * Uses useSettingsForm hook for form logic
 */

"use client";

import { useAuth } from "@/hooks/useAuth";
import { useSettingsForm } from "@/hooks/useSettingsForm";
import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
  const { user, userProfile } = useAuth();
  const { state, setVoiceEnabled, setTheme, submit, clearMessages } =
    useSettingsForm();

  return (
    <div className="max-w-2xl">
      <div className="bg-white rounded-lg shadow p-6 space-y-8">
        <h1 className="text-3xl font-bold text-brand-primary">Settings</h1>

        {/* Profile Section - Read Only */}
        <div className="border-t pt-8">
          <h2 className="text-xl font-bold mb-4">Profile</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={userProfile?.displayName || ""}
                disabled
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="border-t pt-8">
          <h2 className="text-xl font-bold mb-4">Preferences</h2>
          <div className="space-y-4">
            {/* Voice Toggle */}
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">
                Voice Input
              </label>
              <button
                onClick={() => setVoiceEnabled(!state.voiceEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  state.voiceEnabled ? "bg-brand-primary" : "bg-gray-300"
                }`}
                type="button"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    state.voiceEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Theme Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Theme
              </label>
              <select
                value={state.theme}
                onChange={(e) => setTheme(e.target.value as "light" | "dark")}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white"
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </div>
          </div>
        </div>

        {/* Status Messages */}
        {state.error && (
          <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            <p className="text-sm">{state.error}</p>
          </div>
        )}

        {state.success && (
          <div className="p-3 bg-green-100 border border-green-400 text-green-700 rounded">
            <p className="text-sm">Settings saved successfully!</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="border-t pt-8 flex gap-4">
          <Button
            onClick={submit}
            isLoading={state.loading}
            disabled={state.loading}
          >
            Save Changes
          </Button>
          <Button
            onClick={clearMessages}
            variant="ghost"
            disabled={state.loading}
          >
            Clear Messages
          </Button>
        </div>
      </div>
    </div>
  );
}
