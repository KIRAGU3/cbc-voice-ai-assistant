/**
 * Chat Page
 */

"use client";

import { useAuth } from "@/hooks/useAuth";
import { useChat } from "@/hooks/useChat";
import { ChatPanel } from "@/components/Chat/ChatPanel";
import { ChatHistory } from "@/components/Chat/ChatHistory";
import { useEffect } from "react";

export default function ChatPage() {
  const { user, loading: authLoading } = useAuth();
  const {
    sessions,
    currentSessionId,
    messages,
    loading: chatLoading,
    error,
    sendMessage,
    createSession,
    loadSession,
    deleteSession,
  } = useChat(user?.uid);

  // Create initial session if none exists
  useEffect(() => {
    if (user && sessions.length === 0 && !currentSessionId) {
      createSession("New Chat");
    }
  }, [user, sessions.length, currentSessionId, createSession]);

  const handleCreateNew = async () => {
    const title = prompt("Enter chat title:", "New Chat");
    if (title) {
      await createSession(title);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please sign in to access chat</p>
      </div>
    );
  }

  return (
    <div className="flex gap-4 p-4">
      {/* Sidebar - History */}
      <div className="w-64 bg-white rounded-lg shadow">
        <ChatHistory
          sessions={sessions}
          currentSessionId={currentSessionId}
          onSelectSession={loadSession}
          onDeleteSession={deleteSession}
          onCreateNew={handleCreateNew}
        />
      </div>

      {/* Main - Chat */}
      <div className="flex-1 bg-white rounded-lg shadow">
        {currentSessionId ? (
          <ChatPanel
            messages={messages}
            onSendMessage={sendMessage}
            isLoading={chatLoading}
            error={error}
          />
        ) : (
          <div className="h-full flex items-center justify-center text-gray-500">
            <p>Select or create a chat to begin</p>
          </div>
        )}
      </div>
    </div>
  );
}
