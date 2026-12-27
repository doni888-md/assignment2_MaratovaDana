const Song = require('../models/songs.model');
const { HttpError } = require('../errors');

// validate() for POST/PUT, validate({ partial: true }) for PATCH
function validate({ partial = false } = {}) {
  return (req, res, next) => {
    const { errors, data } = Song.validate(req.body ?? {}, partial);
    if (errors.length) throw new HttpError(400, 'Validation failed', errors);
    req.validated = data;
    next();
  };
}

module.exports = validate;