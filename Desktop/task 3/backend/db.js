// backend/db.js
const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'smartcity',
  password: 'yourpassword',
  port: 5432,
});

module.exports = pool;
