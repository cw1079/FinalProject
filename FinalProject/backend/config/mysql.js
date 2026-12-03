/**
 * Database configuration.
 * Creates a shared connection pool to the MySQL database.
 * Routes import this pool to execute parameterized queries.
 */
const fs = require('node:fs');
const net = require('node:net');
const path = require('node:path');
const mysql = require('mysql2/promise');

const socketPath = process.env.INSTANCE_CONNECTION_NAME
  ? `/cloudsql/${process.env.INSTANCE_CONNECTION_NAME}`
  : process.env.DB_SOCKET_PATH;

const host = process.env.DB_HOST;
const port = Number(process.env.DB_PORT) || 3306;
const serverName = process.env.DB_TLS_SERVER_NAME;
const caPath = process.env.DB_TLS_CA_PATH;
let tcp = { host, port };

// Configuration for TLS connection (required for some Cloud SQL setups)
if (!socketPath && (serverName || caPath)) {
  if (!serverName || !caPath) {
    throw new Error('Set both DB_TLS_SERVER_NAME and DB_TLS_CA_PATH to enable MySQL TLS.');
  }
  tcp = {
    host: serverName,
    port,
    // Connect to the configured IP while verifying the certificate's DNS name.
    stream: () => net.connect(port, host || serverName),
    ssl: {
      ca: fs.readFileSync(path.resolve(__dirname, '..', caPath)),
      rejectUnauthorized: true,
      verifyIdentity: true,
    },
  };
}

const pool = mysql.createPool({
  ...(socketPath
    ? { socketPath }
    : tcp),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 5, // small limit suitable for low-tier Cloud SQL instances
});

module.exports = pool;
