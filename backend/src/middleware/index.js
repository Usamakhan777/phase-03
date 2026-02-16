const { authenticate } = require('./auth');
const { errorHandler, notFoundHandler } = require('./errorHandler');
const { validateBody, validateQuery } = require('./validation');

module.exports = {
  authenticate,
  errorHandler,
  notFoundHandler,
  validateBody,
  validateQuery,
};
