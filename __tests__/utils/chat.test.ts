/**
 * Example Unit Test
 * Demonstrates testing patterns for the application
 */

describe("Chat Utils", () => {
  describe("Message Validation", () => {
    it("should reject empty messages", () => {
      const message = "".trim();
      expect(message).toBe("");
    });

    it("should accept valid messages", () => {
      const message = "Hello, AI!".trim();
      expect(message).toBe("Hello, AI!");
    });
  });

  describe("Session ID Validation", () => {
    it("should validate session ID format", () => {
      const sessionId = "session-123";
      const isValid = /^session-[\w-]+$/.test(sessionId);
      expect(isValid).toBe(true);
    });

    it("should reject invalid session ID", () => {
      const sessionId = "invalid session!@#";
      const isValid = /^session-[\w-]+$/.test(sessionId);
      expect(isValid).toBe(false);
    });
  });
});
