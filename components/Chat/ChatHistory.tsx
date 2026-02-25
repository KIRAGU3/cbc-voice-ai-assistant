/**
 * Chat History Component
 * Display list of chat sessions
 */

"use client";

import React from "react";
import { ChatSession } from "@/lib/firebase/types";
import { Button } from "@/components/ui/Button";

interface ChatHistoryProps {
  sessions: ChatSession[];
  currentSessionId: string | null;
  onSelectSession: (sessionId: string) => void;
  onDeleteSession: (sessionId: string) => void;
  onCreateNew: () => void;
}

export function ChatHistory({
  sessions,
  currentSessionId,
  onSelectSession,
  onDeleteSession,
  onCreateNew,
}: ChatHistoryProps) {
  return (
    <div className="flex flex-col h-full bg-gray-50 border-r border-gray-200">
      {/* New Chat Button */}
      <div className="p-4 border-b border-gray-200">
        <Button
          onClick={onCreateNew}
          variant="primary"
          size="md"
          className="w-full"
        >
          New Chat
        </Button>
      </div>

      {/* Sessions List */}
      <div className="flex-1 overflow-y-auto">
        {sessions.length === 0 ? (
          <div className="p-4 text-center text-gray-500 text-sm">
            No conversations yet
          </div>
        ) : (
          <ul className="space-y-2 p-4">
            {sessions.map((session) => (
              <li key={session.id}>
                <button
                  onClick={() => onSelectSession(session.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    currentSessionId === session.id
                      ? "bg-brand-primary text-white"
                      : "hover:bg-gray-200 text-gray-900"
                  }`}
                >
                  <p className="text-sm font-medium truncate">
                    {session.title}
                  </p>
                  <p className="text-xs opacity-70">
                    {new Date(session.updatedAt).toLocaleDateString()}
                  </p>
                </button>
                <button
                  onClick={() => onDeleteSession(session.id)}
                  className="text-xs text-red-600 hover:text-red-800 mt-1 ml-3"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
