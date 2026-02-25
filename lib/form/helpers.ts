/**
 * Form Utilities
 * Centralized form handling logic
 */

/**
 * Normalize email input
 */
export function normalizeEmail(email: string): string {
  return email.toLowerCase().trim();
}

/**
 * Get form field error message
 */
export function getFieldError(
  fieldName: string,
  value: any,
  validation: Record<string, (val: any) => string | null>
): string | null {
  const validator = validation[fieldName];
  return validator ? validator(value) : null;
}

/**
 * Check if all form fields are valid
 */
export function isFormValid(
  formData: Record<string, any>,
  validation: Record<string, (val: any) => string | null>
): boolean {
  return Object.keys(validation).every(
    (field) => validation[field](formData[field]) === null
  );
}

/**
 * Get all form errors
 */
export function getAllFormErrors(
  formData: Record<string, any>,
  validation: Record<string, (val: any) => string | null>
): Record<string, string> {
  const errors: Record<string, string> = {};

  Object.keys(validation).forEach((field) => {
    const error = validation[field](formData[field]);
    if (error) {
      errors[field] = error;
    }
  });

  return errors;
}

/**
 * Reset form data to initial state
 */
export function resetForm<T extends Record<string, any>>(
  initialState: T
): T {
  return Object.entries(initialState).reduce((acc, [key, value]) => {
    if (typeof value === "string") {
      acc[key] = "";
    } else if (typeof value === "boolean") {
      acc[key] = false;
    } else if (value === null) {
      acc[key] = null;
    } else {
      acc[key] = value;
    }
    return acc;
  }, {} as T);
}
