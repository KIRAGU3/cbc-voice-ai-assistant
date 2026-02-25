/**
 * Chat Panel Component
 * PURE UI COMPONENT - No business logic
 * All chat operations delegated to parent via callback
 */

"use client";

import React from "react";
import { ChatMessage } from "@/lib/firebase/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface ChatPanelProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => Promise<void>;
  isLoading: boolean;
  error?: string | null;
}

/**
 * Dumb component - receives all props
 * Parent handles: useChat hook, message logic
 * Component handles: Only rendering and user input
 */
export function ChatPanel({
  messages,
  onSendMessage,
  isLoading,
  error,
}: ChatPanelProps) {
  const handleSubmit = async (e: React.FormEvent, input: string) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    await onSendMessage(input);
  };

  return (
    <ChatPanelContent
      messages={messages}
      isLoading={isLoading}
      error={error}
      onSubmit={handleSubmit}
    />
  );
}

interface ChatPanelContentProps {
  messages: ChatMessage[];
  isLoading: boolean;
  error?: string | null;
  onSubmit: (e: React.FormEvent, input: string) => Promise<void>;
}

/**
 * Internal component for rendering chat UI
 * Separated to keep input state local
 */
function ChatPanelContent({
  messages,
  isLoading,
  error,
  onSubmit,
}: ChatPanelContentProps) {
  const [input, setInput] = React.useState("");

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    await onSubmit(e, input);
    setInput("");
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow">
      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-gray-500">
            <p>Start a new conversation</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  msg.role === "user"
                    ? "bg-brand-primary text-white"
                    : "bg-gray-200 text-gray-900"
                }`}
              >
                <p className="text-sm">{msg.content}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="px-4 py-2 bg-red-100 border border-red-400 text-red-700 rounded">
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Input Area */}
      <form onSubmit={handleFormSubmit} className="p-4 border-t border-gray-200">
        <div className="flex gap-2">
          <Input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            disabled={isLoading}
          />
          <Button type="submit" isLoading={isLoading} size="md" disabled={isLoading}>
            Send
          </Button>
        </div>
      </form>
    </div>
  );
}
