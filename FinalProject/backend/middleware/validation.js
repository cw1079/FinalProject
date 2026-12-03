/**
 * Small helper functions for server-side input validation.
 * These ensure that incoming data from the client follows expected formats before processing.
 */

const EMAIL_RE = /^\S+@\S+\.\S+$/;

/**
 * Trims whitespace from a string value. Returns an empty string if input is not a string.
 */
function clean(value) {
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Parses a value into a positive integer. Returns null if invalid or not a safe integer.
 */
function toPositiveInt(value) {
  if (typeof value !== 'number' && (typeof value !== 'string' || !/^\d+$/.test(value))) return null;
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 && n <= 2147483647 ? n : null;
}

/**
 * Validates an email address against a regular expression and checks the maximum length.
 */
function isValidEmail(email) {
  return EMAIL_RE.test(email) && email.length <= 255;
}

module.exports = { clean, toPositiveInt, isValidEmail };
