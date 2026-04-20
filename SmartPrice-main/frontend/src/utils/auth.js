// ─── auth.js ────────────────────────────────────────────────────────────────
// Centralized auth helpers used across App.jsx, ProtectedRoute, Login, Header.
// All auth state lives in localStorage under the key "user".
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Returns the parsed user object from localStorage, or null if not found / invalid.
 */
export function getUser() {
  try {
    const raw = localStorage.getItem('user');
    if (!raw) return null;
    const user = JSON.parse(raw);
    // Basic sanity check — must have a username field
    return user && user.username ? user : null;
  } catch {
    // Corrupt JSON in localStorage — treat as logged out
    return null;
  }
}

/**
 * Returns true if the user is logged in, false otherwise.
 */
export function isLoggedIn() {
  return getUser() !== null;
}

/**
 * Saves a user object to localStorage (call after successful login).
 * @param {{ username: string }} user
 */
export function saveUser(user) {
  localStorage.setItem('user', JSON.stringify(user));
}

/**
 * Removes the user from localStorage (call on logout).
 */
export function removeUser() {
  localStorage.removeItem('user');
}
