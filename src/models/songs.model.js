const pool = require('../db');
const { isUuid } = require('../uuid');

const FIELDS = ['title', 'artist', 'genre', 'durationSec'];
const MAX_INTEGER = 2147483647; // largest value of the PostgreSQL INTEGER type

// Maps snake_case columns to the camelCase names of the API
const COLUMNS = `id, title, artist, genre, duration_sec AS "durationSec",
  created_at AS "createdAt", updated_at AS "updatedAt"`;

const isNonEmptyString = (v) => typeof v === 'string' && v.trim() !== '';

const rules = {
  title: (v) => isNonEmptyString(v) || 'title must be a non-empty string',
  artist: (v) => isNonEmptyString(v) || 'artist must be a non-empty string',
  genre: (v) => isNonEmptyString(v) || 'genre must be a non-empty string',
  durationSec: (v) =>
    (Number.isInteger(v) && v > 0 && v <= MAX_INTEGER) || 'durationSec must be a positive integer',
};

function validate(body, partial = false) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: ['Body must be a JSON object'], data: {} };
  }
  const errors = [];
  const data = {};
  for (const field of FIELDS) {
    const value = body[field];
    if (value === undefined) {
      if (!partial) errors.push(`${field} is required`);
      continue;
    }
    const result = rules[field](value);
    if (result === true) data[field] = value;
    else errors.push(result);
  }
  return { errors, data };
}

async function findAll(artist) {
  const filter = typeof artist === 'string' ? artist : null;
  const { rows } = await pool.query(
    `SELECT ${COLUMNS} FROM songs
     WHERE $1::text IS NULL OR lower(artist) = lower($1::text)
     ORDER BY created_at, id`,
    [filter],
  );
  return rows;
}

async function findById(id) {
  if (!isUuid(id)) return null;
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM songs WHERE id = $1`, [id]);
  return rows[0] || null;
}

async function create({ title, artist, genre, durationSec }) {
  const { rows } = await pool.query(
    `INSERT INTO songs (title, artist, genre, duration_sec)
     VALUES ($1, $2, $3, $4)
     RETURNING ${COLUMNS}`,
    [title, artist, genre, durationSec],
  );
  return rows[0];
}

// A field that is missing (PATCH) is sent as NULL, so COALESCE keeps the old value.
// PUT uses the same query: validation guarantees that all fields are present.
async function update(id, { title, artist, genre, durationSec }) {
  if (!isUuid(id)) return null;
  const { rows } = await pool.query(
    `UPDATE songs
     SET title = COALESCE($2, title),
         artist = COALESCE($3, artist),
         genre = COALESCE($4, genre),
         duration_sec = COALESCE($5, duration_sec),
         updated_at = now()
     WHERE id = $1
     RETURNING ${COLUMNS}`,
    [id, title ?? null, artist ?? null, genre ?? null, durationSec ?? null],
  );
  return rows[0] || null;
}

async function remove(id) {
  if (!isUuid(id)) return false;
  const { rowCount } = await pool.query('DELETE FROM songs WHERE id = $1', [id]);
  return rowCount > 0;
}

module.exports = { validate, findAll, findById, create, replace: update, update, remove };
