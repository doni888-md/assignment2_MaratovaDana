const express = require('express');
const controller = require('../controllers/songs.controller');
const Song = require('../models/songs.model');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const router = express.Router();

router
  .route('/')
  .get(controller.list)
  .post(validate(Song), controller.create)
  .all(methodNotAllowed(['GET', 'POST']));

router
  .route('/:id')
  .get(controller.getOne)
  .put(validate(Song), controller.replace)
  .patch(validate(Song, { partial: true }), controller.update)
  .delete(controller.remove)
  .all(methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE']));

router
  .route('/:id/details')
  .get(controller.getDetails)
  .all(methodNotAllowed(['GET']));

module.exports = router;