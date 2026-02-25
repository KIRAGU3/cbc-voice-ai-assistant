/**
 * Custom Hook - useSettingsForm
 * Handles settings form state and submission
 */

"use client";

import { useState } from "react";

export interface SettingsFormState {
  voiceEnabled: boolean;
  theme: "light" | "dark";
  loading: boolean;
  error: string | null;
  success: boolean;
}

export interface UseSettingsFormReturn {
  state: SettingsFormState;
  setVoiceEnabled: (enabled: boolean) => void;
  setTheme: (theme: "light" | "dark") => void;
  submit: () => Promise<void>;
  clearMessages: () => void;
}

/**
 * Custom hook for settings form management
 * Separates form logic from UI component
 */
export function useSettingsForm(): UseSettingsFormReturn {
  const [state, setState] = useState<SettingsFormState>({
    voiceEnabled: true,
    theme: "light",
    loading: false,
    error: null,
    success: false,
  });

  const setVoiceEnabled = (enabled: boolean) => {
    setState((prev) => ({ ...prev, voiceEnabled: enabled }));
  };

  const setTheme = (theme: "light" | "dark") => {
    setState((prev) => ({ ...prev, theme }));
  };

  const clearMessages = () => {
    setState((prev) => ({ ...prev, error: null, success: false }));
  };

  const submit = async (): Promise<void> => {
    clearMessages();
    setState((prev) => ({ ...prev, loading: true }));

    try {
      // TODO: Replace with actual API call to save settings
      // const response = await fetch('/api/settings', {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     voiceEnabled: state.voiceEnabled,
      //     theme: state.theme,
      //   }),
      // });

      // Simulated success for now
      await new Promise((resolve) => setTimeout(resolve, 500));

      setState((prev) => ({ ...prev, success: true }));

      // Clear success message after 3 seconds
      setTimeout(() => {
        setState((prev) => ({ ...prev, success: false }));
      }, 3000);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to save settings";
      setState((prev) => ({ ...prev, error: errorMessage }));
      console.error("Settings error:", err);
    } finally {
      setState((prev) => ({ ...prev, loading: false }));
    }
  };

  return {
    state,
    setVoiceEnabled,
    setTheme,
    submit,
    clearMessages,
  };
}
