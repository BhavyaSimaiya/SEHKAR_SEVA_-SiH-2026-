const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'sehkar_seva',
  password: 'bhavyasimaiya@3574',
  port: 5432,
});

module.exports = pool;