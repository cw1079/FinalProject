// middleware/auth.js
// Blocks requests from users who are not logged in (no user_id in their session).
function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'You must be logged in.' });
  }
  next();
}

module.exports = { requireAuth };
