const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../config/mysql');
const { clean, isValidEmail } = require('../middleware/validation');

const router = express.Router();
const SALT_ROUNDS = 10;

router.post('/register', async (req, res, next) => {
  try {
    const username = clean(req.body.username);
    const email = clean(req.body.email).toLowerCase();
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    const confirm = req.body.confirm;

    const errors = [];
    if (!username || !email || !password) errors.push('All fields are required.');
    if (username && (username.length < 3 || username.length > 50)) errors.push('Username must be 3-50 characters.');
    if (username && !/^[A-Za-z0-9_]+$/.test(username)) errors.push('Username may only contain letters, numbers, and underscores.');
    if (email && !isValidEmail(email)) errors.push('Please enter a valid email.');
    if (password && password.length < 6) errors.push('Password must be at least 6 characters.');
    if (confirm !== undefined && confirm !== password) errors.push('Passwords do not match.');
    if (errors.length) return res.status(400).json({ error: errors.join(' ') });

    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const [result] = await pool.query(
      'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
      [username, email, hash]
    );

    req.session.userId = result.insertId;
    req.session.save((err) => {
      if (err) return next(err);
      res.status(201).json({ user: { user_id: result.insertId, username, email } });
    });
  } catch (err) {
    next(err);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const username = clean(req.body.username);
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }

    const [rows] = await pool.query(
      'SELECT user_id, username, email, password_hash FROM users WHERE username = ?',
      [username]
    );
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    req.session.userId = user.user_id;
    req.session.save((err) => {
      if (err) return next(err);
      res.json({ user: { user_id: user.user_id, username: user.username, email: user.email } });
    });
  } catch (err) {
    next(err);
  }
});

router.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('gamematch.sid');
    res.json({ message: 'Logged out.' });
  });
});

router.get('/me', async (req, res, next) => {
  try {
    if (!req.session.userId) return res.status(401).json({ error: 'Not logged in.' });
    const [rows] = await pool.query(
      'SELECT user_id, username, email FROM users WHERE user_id = ?',
      [req.session.userId]
    );
    if (!rows[0]) return res.status(401).json({ error: 'Not logged in.' });
    res.json({ user: rows[0] });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
