/**
 * Firebase Type Definitions
 */

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessage {
  id: string;
  userId: string;
  role: "user" | "assistant";
  content: string;
  createdAt: Date;
  updatedAt?: Date;
}

export interface ChatSession {
  id: string;
  userId: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
  lastMessage?: string;
  messageCount: number;
}

export interface UserSettings {
  userId: string;
  theme: "light" | "dark";
  language: string;
  voiceEnabled: boolean;
  notificationsEnabled: boolean;
  updatedAt: Date;
}
