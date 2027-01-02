const { HttpError } = require('../errors');

// validate(Model) for POST/PUT, validate(Model, { partial: true }) for PATCH
function validate(model, { partial = false } = {}) {
  return (req, res, next) => {
    const { errors, data } = model.validate(req.body ?? {}, partial);
    if (errors.length) throw new HttpError(400, 'Validation failed', errors);
    req.validated = data;
    next();
  };
}

module.exports = validate;
