/**
 * Main Express server for GameMatch.
 * This file sets up the backend infrastructure, including sessions, CORS,
 * database connection, and all API endpoints for user authentication,
 * activity discovery, and user favorites.
 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);
const pool = require('./config/mysql');

const bcrypt = require('bcryptjs');
const { clean, toPositiveInt, isValidEmail } = require('./middleware/validation');
const { requireAuth } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3000;
if (!process.env.SESSION_SECRET) throw new Error('Set SESSION_SECRET before starting GameMatch.');

const SALT_ROUNDS = 10;
const ACTIVITY_COLUMNS = `
  a.activity_id, a.name, a.description, a.setting, a.social_type, a.energy_level,
  a.min_duration_mins, a.max_duration_mins, c.category_id, c.category_name`;

const SETTINGS = ['indoor', 'outdoor', 'either'];
const SOCIALS = ['solo', 'social', 'either'];
const ENERGIES = ['low', 'medium', 'high'];

const sessionStore = new MySQLStore({ createDatabaseTable: false }, pool);

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use((req, res, next) => {
  if (!req.body || Array.isArray(req.body)) req.body = {};
  next();
});

// schema.sql creates the sessions table.
app.use(
  session({
    name: 'gamematch.sid',
    secret: process.env.SESSION_SECRET,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 24 }, // 1 day
  })
);

/**
 * AUTHENTICATION ROUTES
 */

/**
 * POST /api/auth/register
 * Creates a new user account. Hashes the password and initializes a session.
 */
app.post('/api/auth/register', async (req, res, next) => {
  try {
    const username = clean(req.body.username);
    const email = clean(req.body.email).toLowerCase();
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    const confirm = req.body.confirm;

    const errors = [];
    if (!username || !email || !password) errors.push('All fields are required.');
    if (username && (username.length < 3 || username.length > 50)) errors.push('Username must be 3-50 characters.');
    if (username && !/^[A-Za-z0-9_]+$/.test(username)) errors.push('Username may only contain letters, numbers, and underscores.');
    if (email && !isValidEmail(email)) errors.push('Please enter a valid email (max 255 chars).');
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

/**
 * POST /api/auth/login
 * Authenticates a user and starts a session.
 */
app.post('/api/auth/login', async (req, res, next) => {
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

/**
 * POST /api/auth/logout
 * Destroys the current session and clears the auth cookie.
 */
app.post('/api/auth/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('gamematch.sid');
    res.json({ message: 'Logged out.' });
  });
});

/**
 * GET /api/auth/me
 * Returns the currently logged-in user's profile information.
 */
app.get('/api/auth/me', async (req, res, next) => {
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

/**
 * ACTIVITY & CATEGORY ROUTES
 */

/**
 * GET /api/categories
 * Returns a list of all activity categories.
 */
app.get('/api/categories', async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT category_id, category_name AS name FROM categories ORDER BY category_name'
    );
    res.json({ categories: rows });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/activities
 * Returns a list of all activities with their category information.
 */
app.get('/api/activities', async (req, res, next) => {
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

/**
 * GET /api/activities/:id
 * Returns detailed information for a specific activity.
 */
app.get('/api/activities/:id', async (req, res, next) => {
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

/**
 * POST /api/recommend
 * The core recommendation engine. Calculates a score for each activity based on user
 * preferences (setting, social style, energy, time) and returns the top 12 matches.
 */
app.post('/api/recommend', requireAuth, async (req, res, next) => {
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

/**
 * FAVORITE & PROFILE ROUTES
 */

/**
 * GET /api/favorites
 * Returns all activities favorited by the current user.
 */
app.get('/api/favorites', requireAuth, async (req, res, next) => {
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

/**
 * POST /api/favorites/:id
 * Saves an activity to the user's favorites.
 */
app.post('/api/favorites/:id', requireAuth, async (req, res, next) => {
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

/**
 * DELETE /api/favorites/:id
 * Removes an activity from the user's favorites.
 */
app.delete('/api/favorites/:id', requireAuth, async (req, res, next) => {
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

/**
 * PUT /api/profile
 * Updates the user's email or password.
 */
app.put('/api/profile', requireAuth, async (req, res, next) => {
  try {
    const email = clean(req.body.email).toLowerCase();
    const newPassword = req.body.new_password;

    if (!email || !isValidEmail(email)) return res.status(400).json({ error: 'Valid email required.' });
    if (newPassword !== undefined && newPassword !== '' && (typeof newPassword !== 'string' || newPassword.length < 6)) {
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

/**
 * REPORT ROUTE (Rubric: returns MySQL query results as HTML)
 */
/**
 * GET /api/admin/report
 * Administrative route that returns an HTML table showing activity counts per category.
 */
app.get('/api/admin/report', async (req, res, next) => {
  try {
    const [rows] = await pool.query(`
      SELECT c.category_name, COUNT(a.activity_id) AS activity_count
      FROM categories c
      LEFT JOIN activities a ON c.category_id = a.category_id
      GROUP BY c.category_id
      ORDER BY activity_count DESC
    `);

    let html = '<html><head><title>GameMatch Activity Report</title><style>table{border-collapse:collapse;}th,td{border:1px solid #ccc;padding:8px;}</style></head><body>';
    html += '<h3>Activity Counts by Category</h3>';
    html += '<table><tr><th>Category</th><th>Activities</th></tr>';
    rows.forEach(row => {
      html += `<tr><td>${row.category_name}</td><td>${row.activity_count}</td></tr>`;
    });
    html += '</table></body></html>';
    res.send(html);
  } catch (err) {
    next(err);
  }
});

app.get('/api/health', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT COUNT(*) AS activities FROM activities');
    res.json({ status: 'ok', activities: rows[0].activities });
  } catch (err) {
    next(err);
  }
});

app.use((req, res) => res.status(404).json({ error: 'Route not found.' }));

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Malformed JSON body.' });
  if (err.code === 'ER_DUP_ENTRY') {
    const field = /email/.test(err.message) ? 'email' : 'username';
    return res.status(409).json({ error: `That ${field} is already taken.` });
  }
  // Log the error code without logging submitted values.
  console.error('GameMatch request failed', {
    method: req.method,
    route: req.route?.path,
    code: err.code || err.name,
  });
  if (['ER_ACCESS_DENIED_ERROR', 'ER_DBACCESS_DENIED_ERROR', 'ER_BAD_DB_ERROR',
    'ER_NO_SUCH_TABLE', 'PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED', 'ECONNREFUSED', 'ETIMEDOUT', 'ENOTFOUND', 'ENOENT'].includes(err.code)) {
    return res.status(503).json({ error: 'The database is unavailable. Please try again later.' });
  }
  res.status(500).json({ error: 'Unexpected server error. Please try again.' });
});

app.listen(PORT, () => console.log(`GameMatch API running on http://localhost:${PORT}`));
