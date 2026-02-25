/**
 * Rate Limiting Utility
 * Prevent abuse of API endpoints
 */

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

// Simple in-memory rate limiter (use Redis in production)
const rateLimitMap = new Map<string, RateLimitEntry>();

/**
 * Check if request should be rate limited
 * @param key Unique identifier (user ID, IP, etc.)
 * @param limit Maximum requests
 * @param windowMs Time window in milliseconds
 */
export function checkRateLimit(
  key: string,
  limit: number = 10,
  windowMs: number = 60000
): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(key);

  if (!entry || now > entry.resetTime) {
    // Create new entry
    rateLimitMap.set(key, {
      count: 1,
      resetTime: now + windowMs,
    });
    return true;
  }

  if (entry.count >= limit) {
    return false; // Rate limited
  }

  entry.count++;
  return true; // Allow request
}

/**
 * Get remaining requests for a key
 */
export function getRemainingRequests(
  key: string,
  limit: number = 10
): number {
  const entry = rateLimitMap.get(key);
  if (!entry || Date.now() > entry.resetTime) {
    return limit;
  }
  return Math.max(0, limit - entry.count);
}

/**
 * Clear rate limit for key (for testing)
 */
export function clearRateLimit(key: string): void {
  rateLimitMap.delete(key);
}

/**
 * Clear all rate limits (for testing)
 */
export function clearAllRateLimits(): void {
  rateLimitMap.clear();
}
