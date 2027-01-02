const pool = require('../db');
const { isUuid } = require('../uuid');

const FIELDS = ['author', 'text'];
const COLUMNS = 'id, author, text, created_at AS "createdAt"';

function validate(body) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: ['Body must be a JSON object'], data: {} };
  }
  const errors = [];
  const data = {};
  for (const field of FIELDS) {
    const value = body[field];
    if (value === undefined) errors.push(`${field} is required`);
    else if (typeof value !== 'string' || value.trim() === '') {
      errors.push(`${field} must be a non-empty string`);
    } else data[field] = value;
  }
  return { errors, data };
}

async function findBySong(songId) {
  const { rows } = await pool.query(
    `SELECT ${COLUMNS} FROM comments WHERE song_id = $1 ORDER BY created_at, id`,
    [songId],
  );
  return rows;
}

async function create(songId, { author, text }) {
  const { rows } = await pool.query(
    `INSERT INTO comments (song_id, author, text) VALUES ($1, $2, $3) RETURNING ${COLUMNS}`,
    [songId, author, text],
  );
  return rows[0];
}

// The song_id condition stops a comment from being deleted through another song
async function remove(songId, commentId) {
  if (!isUuid(songId) || !isUuid(commentId)) return false;
  const { rowCount } = await pool.query('DELETE FROM comments WHERE id = $1 AND song_id = $2', [
    commentId,
    songId,
  ]);
  return rowCount > 0;
}

module.exports = { validate, findBySong, create, remove };
