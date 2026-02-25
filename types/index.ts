/**
 * Global TypeScript Definitions
 */

import { User } from "firebase/auth";
import { UserProfile, ChatMessage, ChatSession } from "@/lib/firebase/types";

export interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  error: string | null;
}

export interface ChatContextType {
  sessions: ChatSession[];
  currentSessionId: string | null;
  messages: ChatMessage[];
  loading: boolean;
  error: string | null;
  sendMessage: (content: string) => Promise<void>;
  createSession: (title: string) => Promise<string>;
  loadSession: (sessionId: string) => Promise<void>;
  deleteSession: (sessionId: string) => Promise<void>;
}

export interface AIResponse {
  content: string;
  role: "assistant";
  timestamp: Date;
  tokenUsage?: {
    inputTokens: number;
    outputTokens: number;
  };
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  status: number;
}

export interface VoiceSettings {
  enabled: boolean;
  language: string;
  rate: number;
  pitch: number;
}
