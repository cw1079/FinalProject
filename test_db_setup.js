require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function setup() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD,
    multipleStatements: true
  });

  const dbName = 'gamematch_test_' + Date.now();
  console.log('Creating test database:', dbName);
  await connection.query(`CREATE DATABASE \`${dbName}\``);
  await connection.query(`USE \`${dbName}\``);

  const schema = fs.readFileSync(path.join(__dirname, 'GameMatch-BackEnd/sql/schema.sql'), 'utf8');
  await connection.query(schema);

  const seed = fs.readFileSync(path.join(__dirname, 'GameMatch-BackEnd/sql/seed.sql'), 'utf8');
  await connection.query(seed);

  console.log('Test database ready.');
  await connection.end();
  return dbName;
}

setup().then(dbName => {
    process.stdout.write(dbName);
    process.exit(0);
}).catch(err => {
    console.error(err);
    process.exit(1);
});
