const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const FILE = path.join(__dirname, '..', '..', 'data', 'songs.json');
const FIELDS = ['title', 'artist', 'genre', 'durationSec'];

const isNonEmptyString = (v) => typeof v === 'string' && v.trim() !== '';

const rules = {
  title: (v) => isNonEmptyString(v) || 'title must be a non-empty string',
  artist: (v) => isNonEmptyString(v) || 'artist must be a non-empty string',
  genre: (v) => isNonEmptyString(v) || 'genre must be a non-empty string',
  durationSec: (v) => (Number.isInteger(v) && v > 0) || 'durationSec must be a positive integer',
};

async function writeAll(items) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(items, null, 2));
}

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf8'));
  } catch (err) {
    if (err.code === 'ENOENT') {
      await writeAll([]);
      return [];
    }
    throw err;
  }
}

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
  const items = await readAll();
  if (typeof artist !== 'string') return items;
  return items.filter((song) => song.artist.toLowerCase() === artist.toLowerCase());
}

async function findById(id) {
  const items = await readAll();
  return items.find((song) => song.id === id) || null;
}

async function create(data) {
  const now = new Date().toISOString();
  const song = { id: crypto.randomUUID(), ...data, createdAt: now, updatedAt: now };
  const items = await readAll();
  items.push(song);
  await writeAll(items);
  return song;
}

async function replace(id, data) {
  const items = await readAll();
  const index = items.findIndex((song) => song.id === id);
  if (index === -1) return null;
  const old = items[index];
  items[index] = { id: old.id, ...data, createdAt: old.createdAt, updatedAt: new Date().toISOString() };
  await writeAll(items);
  return items[index];
}

async function update(id, data) {
  const items = await readAll();
  const index = items.findIndex((song) => song.id === id);
  if (index === -1) return null;
  items[index] = { ...items[index], ...data, updatedAt: new Date().toISOString() };
  await writeAll(items);
  return items[index];
}

async function remove(id) {
  const items = await readAll();
  const index = items.findIndex((song) => song.id === id);
  if (index === -1) return false;
  items.splice(index, 1);
  await writeAll(items);
  return true;
}

module.exports = { validate, findAll, findById, create, replace, update, remove };