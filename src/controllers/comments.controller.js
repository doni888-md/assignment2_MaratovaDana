const Song = require('../models/songs.model');
const Comment = require('../models/comments.model');
const { HttpError } = require('../errors');

async function requireSong(id) {
  const song = await Song.findById(id);
  if (!song) throw new HttpError(404, 'Song not found');
}

async function list(req, res) {
  await requireSong(req.params.id);
  const comments = await Comment.findBySong(req.params.id);
  res.json({ count: comments.length, data: comments });
}

async function create(req, res) {
  await requireSong(req.params.id);
  const comment = await Comment.create(req.params.id, req.validated);
  res.status(201).json({ data: comment });
}

async function remove(req, res) {
  const deleted = await Comment.remove(req.params.id, req.params.commentId);
  if (!deleted) throw new HttpError(404, 'Comment not found');
  res.status(204).end();
}

module.exports = { list, create, remove };
