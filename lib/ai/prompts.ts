/**
 * AI Prompt Templates
 * Centralized prompt management for consistency
 */

export const SYSTEM_PROMPTS = {
  assistant: `You are CBC Voice AI Assistant, a helpful and knowledgeable assistant trained to help users with various tasks. 
You are professional, empathetic, and provide accurate information.
Always maintain context from the conversation history.
If you don't know something, say so honestly.
Keep responses concise unless asked for more detail.`,

  supportAgent: `You are a customer support agent. Help users with their issues professionally and courteously.
Provide clear solutions or escalate to human support if needed.`,
};

export const USER_PROMPTS = {
  getGreeting: (name?: string) =>
    `Greet the user warmly${name ? ` by name (${name})` : ""}`,

  summarizeConversation: () =>
    "Please provide a brief summary of our conversation so far.",

  clarifyInput: (userInput: string) =>
    `The user said: "${userInput}" - can you rephrase what they're asking for clarity?`,
};
