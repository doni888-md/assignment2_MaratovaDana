const Song = require('../models/songs.model');
const { HttpError } = require('../errors');

async function list(req, res) {
  const songs = await Song.findAll(req.query.artist);
  res.json({ count: songs.length, data: songs });
}

async function getOne(req, res) {
  const song = await Song.findById(req.params.id);
  if (!song) throw new HttpError(404, 'Song not found');
  res.json({ data: song });
}

async function create(req, res) {
  const song = await Song.create(req.validated);
  res.status(201).set('Location', `${req.baseUrl}/${song.id}`).json({ data: song });
}

async function replace(req, res) {
  const song = await Song.replace(req.params.id, req.validated);
  if (!song) throw new HttpError(404, 'Song not found');
  res.json({ data: song });
}

async function update(req, res) {
  const song = await Song.update(req.params.id, req.validated);
  if (!song) throw new HttpError(404, 'Song not found');
  res.json({ data: song });
}

async function remove(req, res) {
  const deleted = await Song.remove(req.params.id);
  if (!deleted) throw new HttpError(404, 'Song not found');
  res.status(204).end();
}

module.exports = { list, getOne, create, replace, update, remove };