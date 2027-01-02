const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 5000,
});

// An idle connection can break (e.g. PostgreSQL restarts); without this listener Node would exit.
pool.on('error', (err) => {
  console.error('Database pool error:', err.message);
});

module.exports = pool;
