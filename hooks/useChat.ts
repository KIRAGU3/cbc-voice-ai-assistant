/**
 * Custom Hooks - useChat
 * Manage chat sessions and messages
 */

"use client";

import { useEffect, useState } from "react";
import { ChatContextType } from "@/types/index";
import { ChatMessage, ChatSession } from "@/lib/firebase/types";
import {
  getChatSessions,
  getChatMessages,
  addChatMessage as addChatMessageDB,
  createChatSession as createChatSessionDB,
  deleteChatSession as deleteChatSessionDB,
} from "@/lib/db/firestore";

export function useChat(userId: string | undefined): ChatContextType {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load sessions on mount
  useEffect(() => {
    if (!userId) return;

    const loadSessions = async () => {
      try {
        setLoading(true);
        const fetchedSessions = await getChatSessions(userId);
        setSessions(fetchedSessions);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load sessions");
        console.error("Error loading sessions:", err);
      } finally {
        setLoading(false);
      }
    };

    loadSessions();
  }, [userId]);

  // Load messages when session changes
  useEffect(() => {
    if (!currentSessionId) return;

    const loadMessages = async () => {
      try {
        setLoading(true);
        const fetchedMessages = await getChatMessages(currentSessionId);
        setMessages(fetchedMessages);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load messages");
        console.error("Error loading messages:", err);
      } finally {
        setLoading(false);
      }
    };

    loadMessages();
  }, [currentSessionId]);

  const sendMessage = async (content: string): Promise<void> => {
    if (!userId || !currentSessionId) {
      throw new Error("User or session not initialized");
    }

    try {
      setLoading(true);

      // Add user message
      await addChatMessageDB(currentSessionId, userId, "user", content);

      // Call AI endpoint
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId: currentSessionId,
          userId,
          userMessage: content,
          messages: messages,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get AI response");
      }

      const aiData = await response.json();

      if (aiData.data?.content) {
        await addChatMessageDB(
          currentSessionId,
          "ai",
          "assistant",
          aiData.data.content
        );
      }

      // Reload messages
      const updatedMessages = await getChatMessages(currentSessionId);
      setMessages(updatedMessages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message");
      console.error("Error sending message:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createSession = async (title: string): Promise<string> => {
    if (!userId) throw new Error("User not initialized");

    try {
      setLoading(true);
      const sessionId = await createChatSessionDB(userId, title);
      const updatedSessions = await getChatSessions(userId);
      setSessions(updatedSessions);
      setCurrentSessionId(sessionId);
      setMessages([]);
      return sessionId;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create session");
      console.error("Error creating session:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const loadSession = async (sessionId: string): Promise<void> => {
    try {
      setLoading(true);
      setCurrentSessionId(sessionId);
      const fetchedMessages = await getChatMessages(sessionId);
      setMessages(fetchedMessages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load session");
      console.error("Error loading session:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteSession = async (sessionId: string): Promise<void> => {
    try {
      setLoading(true);
      await deleteChatSessionDB(sessionId);
      if (currentSessionId === sessionId) {
        setCurrentSessionId(null);
        setMessages([]);
      }
      const updatedSessions = await getChatSessions(userId || "");
      setSessions(updatedSessions);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete session");
      console.error("Error deleting session:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    sessions,
    currentSessionId,
    messages,
    loading,
    error,
    sendMessage,
    createSession,
    loadSession,
    deleteSession,
  };
}
