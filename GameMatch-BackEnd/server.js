require('dotenv').config();

const express = require('express');
const cors = require('cors');
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);
const pool = require('./config/mysql');

const app = express();
const PORT = process.env.PORT || 3000;
if (!process.env.SESSION_SECRET) throw new Error('Set SESSION_SECRET before starting GameMatch.');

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

app.get('/api/health', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT COUNT(*) AS activities FROM activities');
    res.json({ status: 'ok', activities: rows[0].activities });
  } catch (err) {
    next(err);
  }
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api', require('./routes/activities'));
app.use('/api', require('./routes/favorites'));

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
