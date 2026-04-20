import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Resolve the path to users.json relative to this file
const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);
const USERS_FILE = join(__dirname, '../data/users.json');

// ── Helpers ──────────────────────────────────────────────────────────────────

function readUsers() {
  try {
    const raw = readFileSync(USERS_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return []; // return empty array if file is missing or corrupt
  }
}

function writeUsers(users) {
  writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
}

// ── Auth functions ────────────────────────────────────────────────────────────

/**
 * Register a new user.
 * Returns { success, message, user? }
 */
export function registerUser(username, password) {
  // Validation
  if (!username || !username.trim()) {
    return { success: false, message: 'Username is required.' };
  }
  if (!password || !password.trim()) {
    return { success: false, message: 'Password is required.' };
  }

  const users = readUsers();

  // Check for duplicate username
  const exists = users.find(u => u.username === username.trim());
  if (exists) {
    return { success: false, message: 'Username already taken. Please choose another.' };
  }

  // Save new user
  const newUser = { username: username.trim(), password: password.trim() };
  users.push(newUser);
  writeUsers(users);

  return { success: true, message: 'Registration successful!' };
}

/**
 * Login an existing user.
 * Returns { success, message, user? }
 */
export function loginUser(username, password) {
  // Validation
  if (!username || !username.trim()) {
    return { success: false, message: 'Username is required.' };
  }
  if (!password || !password.trim()) {
    return { success: false, message: 'Password is required.' };
  }

  const users = readUsers();

  // Find user matching both username AND password
  const user = users.find(
    u => u.username === username.trim() && u.password === password.trim()
  );

  if (!user) {
    return { success: false, message: 'Invalid username or password.' };
  }

  // Return user without exposing password to the frontend
  return { success: true, message: 'Login successful!', user: { username: user.username } };
}
