const express = require('express');
const pool = require('../config/mysql');
const { requireAuth } = require('../middleware/auth');
const { toPositiveInt } = require('../middleware/validation');

const router = express.Router();

const ACTIVITY_COLUMNS = `
  a.activity_id, a.name, a.description, a.setting, a.social_type, a.energy_level,
  a.min_duration_mins, a.max_duration_mins, c.category_id, c.category_name`;

router.get('/categories', async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT category_id, category_name AS name FROM categories ORDER BY category_name'
    );
    res.json({ categories: rows });
  } catch (err) {
    next(err);
  }
});

router.get('/activities', async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT ${ACTIVITY_COLUMNS}
         FROM activities a
         JOIN categories c ON c.category_id = a.category_id
        ORDER BY a.name`
    );
    res.json({ activities: rows });
  } catch (err) {
    next(err);
  }
});

router.get('/activities/:id', async (req, res, next) => {
  const activityId = toPositiveInt(req.params.id);
  if (!activityId) return res.status(400).json({ error: 'Invalid activity ID.' });

  try {
    const [[activity]] = await pool.query(
      `SELECT ${ACTIVITY_COLUMNS}
         FROM activities a
         JOIN categories c ON c.category_id = a.category_id
        WHERE a.activity_id = ?`,
      [activityId]
    );
    if (!activity) return res.status(404).json({ error: 'Activity not found.' });
    res.json({ activity });
  } catch (err) {
    next(err);
  }
});

const SETTINGS = ['indoor', 'outdoor', 'either'];
const SOCIALS = ['solo', 'social', 'either'];
const ENERGIES = ['low', 'medium', 'high'];

router.post('/recommend', requireAuth, async (req, res, next) => {
  try {
    const { setting_pref, social_pref, energy_pref } = req.body;
    const maxTime = toPositiveInt(req.body.max_time_mins);
    const hasCategory = req.body.category_id !== null && req.body.category_id !== undefined && req.body.category_id !== '';
    const categoryId = hasCategory ? toPositiveInt(req.body.category_id) : null;

    const errors = [];
    if (!SETTINGS.includes(setting_pref)) errors.push('Invalid setting.');
    if (!SOCIALS.includes(social_pref)) errors.push('Invalid social preference.');
    if (!ENERGIES.includes(energy_pref)) errors.push('Invalid energy level.');
    if (!maxTime || maxTime > 1440) errors.push('Time available must be between 1 and 1440 minutes.');
    if (hasCategory && !categoryId) errors.push('Invalid category.');
    if (errors.length) return res.status(400).json({ error: errors.join(' ') });

    if (categoryId) {
      const [cat] = await pool.query('SELECT category_id FROM categories WHERE category_id = ?', [categoryId]);
      if (!cat[0]) return res.status(404).json({ error: 'Category not found.' });
    }

    // Rank eligible activities by setting, play style, energy, and time.
    // Setting and play style earn 3 points each. Energy earns up to 3, time up to 1.
    const energyRank = ENERGIES.indexOf(energy_pref) + 1;
    const [rows] = await pool.query(
      `SELECT ${ACTIVITY_COLUMNS},
          ( CASE WHEN ? = 'either' OR a.setting = 'either' OR a.setting = ? THEN 3 ELSE 0 END
          + CASE WHEN ? = 'either' OR a.social_type = 'either' OR a.social_type = ? THEN 3 ELSE 0 END
          + CASE ABS(FIELD(a.energy_level, 'low', 'medium', 'high') - ?) WHEN 0 THEN 3 WHEN 1 THEN 1 ELSE 0 END
          + CASE WHEN a.max_duration_mins <= ? THEN 1 ELSE 0 END ) AS score
         FROM activities a
         JOIN categories c ON c.category_id = a.category_id
        WHERE a.min_duration_mins <= ?
          AND (? IS NULL OR a.category_id = ?)
        ORDER BY score DESC, a.name
        LIMIT 12`,
      [setting_pref, setting_pref, social_pref, social_pref, energyRank, maxTime, maxTime, categoryId, categoryId]
    );
    res.json({ activities: rows });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
