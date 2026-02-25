/**
 * String Formatting Utilities
 */

/**
 * Format date to readable string
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

/**
 * Format date to short format (e.g., "Today", "Yesterday")
 */
export function formatDateShort(date: Date): string {
  const now = new Date();
  const dateObj = new Date(date);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const dateNoTime = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());

  if (dateNoTime.getTime() === today.getTime()) {
    return "Today";
  } else if (dateNoTime.getTime() === yesterday.getTime()) {
    return "Yesterday";
  } else {
    return formatDate(date);
  }
}

/**
 * Truncate string with ellipsis
 */
export function truncate(str: string, maxLength: number = 50): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + "...";
}

/**
 * Capitalize first letter
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Convert bytes to readable format
 */
export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
}
