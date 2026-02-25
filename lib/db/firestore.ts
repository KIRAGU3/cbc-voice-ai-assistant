/**
 * Firestore Database Access Layer (Client Side)
 * IMPORTANT: Only use in Client Components and hooks
 * For server-side operations, use firestore-admin.ts
 */

import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  Query,
  DocumentData,
} from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import {
  UserProfile,
  ChatMessage,
  ChatSession,
} from "@/lib/firebase/types";

/**
 * User Profile Operations
 */
export async function createUserProfile(
  userId: string,
  profileData: Omit<UserProfile, "uid" | "createdAt" | "updatedAt">
): Promise<void> {
  try {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, {
      ...profileData,
      uid: userId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  } catch (error) {
    console.error("Error creating user profile:", error);
    throw error;
  }
}

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  try {
    const userRef = doc(db, "users", userId);
    const userSnap = await getDocs(query(collection(db, "users"), where("uid", "==", userId)));

    return userSnap.docs[0]?.data() as UserProfile || null;
  } catch (error) {
    console.error("Error fetching user profile:", error);
    throw error;
  }
}

/**
 * Chat Session Operations
 */
export async function createChatSession(
  userId: string,
  title: string
): Promise<string> {
  try {
    const sessionRef = await addDoc(collection(db, "chatSessions"), {
      userId,
      title,
      createdAt: new Date(),
      updatedAt: new Date(),
      messageCount: 0,
    });
    return sessionRef.id;
  } catch (error) {
    console.error("Error creating chat session:", error);
    throw error;
  }
}

export async function getChatSessions(userId: string): Promise<ChatSession[]> {
  try {
    const q: Query<DocumentData> = query(
      collection(db, "chatSessions"),
      where("userId", "==", userId),
      orderBy("updatedAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as ChatSession[];
  } catch (error) {
    console.error("Error fetching chat sessions:", error);
    throw error;
  }
}

/**
 * Chat Message Operations
 */
export async function addChatMessage(
  sessionId: string,
  userId: string,
  role: "user" | "assistant",
  content: string
): Promise<string> {
  try {
    const messageRef = await addDoc(
      collection(db, "chatSessions", sessionId, "messages"),
      {
        userId,
        role,
        content,
        createdAt: new Date(),
      }
    );
    return messageRef.id;
  } catch (error) {
    console.error("Error adding chat message:", error);
    throw error;
  }
}

export async function getChatMessages(sessionId: string): Promise<ChatMessage[]> {
  try {
    const q: Query<DocumentData> = query(
      collection(db, "chatSessions", sessionId, "messages"),
      orderBy("createdAt", "asc")
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as ChatMessage[];
  } catch (error) {
    console.error("Error fetching chat messages:", error);
    throw error;
  }
}

export async function deleteChatSession(
  sessionId: string
): Promise<void> {
  try {
    await deleteDoc(doc(db, "chatSessions", sessionId));
  } catch (error) {
    console.error("Error deleting chat session:", error);
    throw error;
  }
}
