// middleware/validation.js
// Small helper functions for SERVER-SIDE validation.
// (Never trust the browser: the frontend checks are only for convenience.)

const EMAIL_RE = /^\S+@\S+\.\S+$/;

// Returns the trimmed string, or '' if the value is missing / not a string.
function clean(value) {
  return typeof value === 'string' ? value.trim() : '';
}

// Parses a positive whole number from a URL param or body field. Returns null if invalid.
function toPositiveInt(value) {
  if (typeof value !== 'number' && (typeof value !== 'string' || !/^\d+$/.test(value))) return null;
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 && n <= 2147483647 ? n : null;
}

function isValidEmail(email) {
  return EMAIL_RE.test(email) && email.length <= 255;
}

module.exports = { clean, toPositiveInt, isValidEmail };
