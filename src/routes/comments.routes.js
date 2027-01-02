const express = require('express');
const controller = require('../controllers/comments.controller');
const Comment = require('../models/comments.model');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

// mergeParams gives access to :id from the parent path /api/songs/:id/comments
const router = express.Router({ mergeParams: true });

router
  .route('/')
  .get(controller.list)
  .post(validate(Comment), controller.create)
  .all(methodNotAllowed(['GET', 'POST']));

router
  .route('/:commentId')
  .delete(controller.remove)
  .all(methodNotAllowed(['DELETE']));

module.exports = router;
