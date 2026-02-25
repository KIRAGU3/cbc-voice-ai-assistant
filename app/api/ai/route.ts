/**
 * Protected API Route for AI Operations
 * CRITICAL: Only place where AI is called
 * Uses Firebase Admin SDK for security
 */

import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase/admin";
import {
  getChatMessagesAdmin,
  addChatMessageAdmin,
  updateChatSessionAdmin,
} from "@/lib/db/queries";
import { vertexAI, MODEL_ID } from "@/lib/ai/vertex";
import { SYSTEM_PROMPTS } from "@/lib/ai/prompts";
import { APIResponse, AIResponse } from "@/types/index";

interface AIRequestBody {
  sessionId: string;
  userId: string;
  userMessage: string;
  messages?: any[];
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    // Verify authentication
    const authHeader = request.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json<APIResponse<null>>(
        { success: false, error: "Unauthorized", status: 401 },
        { status: 401 }
      );
    }

    const idToken = authHeader.substring(7);

    let userId: string;
    try {
      const decodedToken = await adminAuth.verifyIdToken(idToken);
      userId = decodedToken.uid;
    } catch (error) {
      return NextResponse.json<APIResponse<null>>(
        { success: false, error: "Invalid token", status: 401 },
        { status: 401 }
      );
    }

    // Parse request body
    const {
      sessionId,
      userMessage,
      messages = [],
    }: AIRequestBody = await request.json();

    if (!sessionId || !userMessage || !userId) {
      return NextResponse.json<APIResponse<null>>(
        { success: false, error: "Missing required fields", status: 400 },
        { status: 400 }
      );
    }

    // Add user message to database
    await addChatMessageAdmin(sessionId, userId, "user", userMessage);

    // Fetch conversation history for context
    const chatHistory = await getChatMessagesAdmin(sessionId);

    // Build prompt with history
    const conversationContext = chatHistory
      .map(
        (msg) =>
          `${msg.role === "user" ? "User" : "Assistant"}: ${msg.content}`
      )
      .join("\n");

    // Call Vertex AI
    const generativeModel = vertexAI.getGenerativeModel({
      model: MODEL_ID,
    });

    const response = await generativeModel.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `${SYSTEM_PROMPTS.assistant}\n\nConversation History:\n${conversationContext}\n\nUser: ${userMessage}`,
            },
          ],
        },
      ],
    });

    const aiContent =
      response.response.candidates?.[0]?.content?.parts?.[0]?.text ||
      "I encountered an error processing your request.";

    // Save AI response to database
    await addChatMessageAdmin(sessionId, "ai-system", "assistant", aiContent);

    // Update session metadata
    await updateChatSessionAdmin(sessionId, {
      messageCount: chatHistory.length + 2,
      lastMessage: userMessage,
    });

    const aiResponse: AIResponse = {
      content: aiContent,
      role: "assistant",
      timestamp: new Date(),
    };

    return NextResponse.json<APIResponse<AIResponse>>(
      { success: true, data: aiResponse, status: 200 },
      { status: 200 }
    );
  } catch (error) {
    console.error("AI API Error:", error);

    const errorMessage =
      error instanceof Error ? error.message : "Internal server error";

    return NextResponse.json<APIResponse<null>>(
      { success: false, error: errorMessage, status: 500 },
      { status: 500 }
    );
  }
}
