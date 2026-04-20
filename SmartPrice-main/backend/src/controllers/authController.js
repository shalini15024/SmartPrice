import { registerUser, loginUser } from '../services/authService.js';

/**
 * POST /api/auth/register
 * Body: { username, password }
 */
export function register(req, res) {
  const { username, password } = req.body;
  const result = registerUser(username, password);

  if (!result.success) {
    // 400 Bad Request for validation errors / duplicate username
    return res.status(400).json({ error: result.message });
  }

  return res.status(201).json({ message: result.message });
}

/**
 * POST /api/auth/login
 * Body: { username, password }
 */
export function login(req, res) {
  const { username, password } = req.body;
  const result = loginUser(username, password);

  if (!result.success) {
    // 401 Unauthorized for wrong credentials
    return res.status(401).json({ error: result.message });
  }

  return res.status(200).json({ message: result.message, user: result.user });
}
