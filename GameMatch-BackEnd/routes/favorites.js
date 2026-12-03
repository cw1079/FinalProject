const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../config/mysql');
const { requireAuth } = require('../middleware/auth');
const { clean, toPositiveInt, isValidEmail } = require('../middleware/validation');

const router = express.Router();
router.use(requireAuth);

// Join favorites with activities and categories to show the saved list.
router.get('/favorites', async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT a.activity_id, a.name, a.description, a.setting, a.social_type, a.energy_level,
              a.min_duration_mins, a.max_duration_mins, c.category_name, f.saved_at
         FROM favorites f
         JOIN activities a ON a.activity_id = f.activity_id
         JOIN categories c ON c.category_id = a.category_id
        WHERE f.user_id = ?
        ORDER BY f.saved_at DESC`,
      [req.session.userId]
    );
    res.json({ favorites: rows });
  } catch (err) {
    next(err);
  }
});

router.post('/favorites/:id', async (req, res, next) => {
  try {
    const activityId = toPositiveInt(req.params.id);
    if (!activityId) return res.status(400).json({ error: 'Invalid activity id.' });

    await pool.query('INSERT INTO favorites (user_id, activity_id) VALUES (?, ?)', [req.session.userId, activityId]);
    res.status(201).json({ message: 'Saved to favorites.' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Already in your favorites.' });
    if (err.code === 'ER_NO_REFERENCED_ROW_2') return res.status(404).json({ error: 'Activity not found.' });
    next(err);
  }
});

router.delete('/favorites/:id', async (req, res, next) => {
  try {
    const activityId = toPositiveInt(req.params.id);
    if (!activityId) return res.status(400).json({ error: 'Invalid activity id.' });

    const [result] = await pool.query(
      'DELETE FROM favorites WHERE user_id = ? AND activity_id = ?',
      [req.session.userId, activityId]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Favorite not found.' });
    res.json({ message: 'Removed from favorites.' });
  } catch (err) {
    next(err);
  }
});

router.put('/profile', async (req, res, next) => {
  try {
    const email = clean(req.body.email).toLowerCase();
    const newPassword = req.body.new_password;

    if (!email || !isValidEmail(email)) return res.status(400).json({ error: 'Valid email required.' });
    if (newPassword !== undefined && (typeof newPassword !== 'string' || newPassword.length < 6)) {
      return res.status(400).json({ error: 'New password must be at least 6 characters.' });
    }

    if (newPassword) {
      const hash = await bcrypt.hash(newPassword, 10);
      await pool.query('UPDATE users SET email = ?, password_hash = ? WHERE user_id = ?', [email, hash, req.session.userId]);
    } else {
      await pool.query('UPDATE users SET email = ? WHERE user_id = ?', [email, req.session.userId]);
    }
    res.json({ message: 'Profile updated.' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'That email is already in use.' });
    next(err);
  }
});

module.exports = router;
