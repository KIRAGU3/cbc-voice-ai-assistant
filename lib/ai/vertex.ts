/**
 * Google Vertex AI Configuration
 * IMPORTANT: Only use in API routes (server-side)
 * Ensure AI_ONLY_FROM_API is never exposed to client
 */

import { VertexAI } from "@google-cloud/vertexai";

if (!process.env.VERTEX_AI_PROJECT_ID) {
  throw new Error("VERTEX_AI_PROJECT_ID is not set");
}

// Initialize Vertex AI client
export const vertexAI = new VertexAI({
  project: process.env.VERTEX_AI_PROJECT_ID,
  location: process.env.VERTEX_AI_LOCATION || "us-central1",
});

export const MODEL_ID = process.env.VERTEX_AI_MODEL_ID || "gemini-1.5-pro";
