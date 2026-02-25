/**
 * Firestore Admin Database Access Layer (Server Side)
 * IMPORTANT: Only use in API routes and server-side code
 * Do NOT use in Client Components
 */

import { adminFirestore } from "@/lib/firebase/admin";
import { UserProfile, ChatMessage, ChatSession } from "@/lib/firebase/types";

/**
 * User Profile Operations (Admin)
 */
export async function createUserProfileAdmin(
  userId: string,
  profileData: Omit<UserProfile, "uid" | "createdAt" | "updatedAt">
): Promise<void> {
  try {
    await adminFirestore.collection("users").doc(userId).set({
      ...profileData,
      uid: userId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  } catch (error) {
    console.error("Error creating user profile (admin):", error);
    throw error;
  }
}

export async function getUserProfileAdmin(userId: string): Promise<UserProfile | null> {
  try {
    const doc = await adminFirestore.collection("users").doc(userId).get();
    return (doc.exists ? doc.data() : null) as UserProfile | null;
  } catch (error) {
    console.error("Error fetching user profile (admin):", error);
    throw error;
  }
}

/**
 * Chat History Operations (Admin)
 */
export async function getChatSessionAdmin(sessionId: string): Promise<ChatSession | null> {
  try {
    const doc = await adminFirestore
      .collection("chatSessions")
      .doc(sessionId)
      .get();
    return (doc.exists ? { id: doc.id, ...doc.data() } : null) as
      | ChatSession
      | null;
  } catch (error) {
    console.error("Error fetching chat session (admin):", error);
    throw error;
  }
}

export async function getChatMessagesAdmin(
  sessionId: string
): Promise<ChatMessage[]> {
  try {
    const snapshot = await adminFirestore
      .collection("chatSessions")
      .doc(sessionId)
      .collection("messages")
      .orderBy("createdAt", "asc")
      .get();

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as ChatMessage[];
  } catch (error) {
    console.error("Error fetching chat messages (admin):", error);
    throw error;
  }
}

export async function addChatMessageAdmin(
  sessionId: string,
  userId: string,
  role: "user" | "assistant",
  content: string
): Promise<string> {
  try {
    const messageRef = await adminFirestore
      .collection("chatSessions")
      .doc(sessionId)
      .collection("messages")
      .add({
        userId,
        role,
        content,
        createdAt: new Date(),
      });
    return messageRef.id;
  } catch (error) {
    console.error("Error adding chat message (admin):", error);
    throw error;
  }
}

/**
 * Update chat session (increment message count, update timestamp)
 */
export async function updateChatSessionAdmin(
  sessionId: string,
  updates: Partial<ChatSession>
): Promise<void> {
  try {
    await adminFirestore
      .collection("chatSessions")
      .doc(sessionId)
      .update({
        ...updates,
        updatedAt: new Date(),
      });
  } catch (error) {
    console.error("Error updating chat session (admin):", error);
    throw error;
  }
}
