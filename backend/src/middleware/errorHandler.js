const { sendResponse } = require('../utils/response');

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  if (statusCode >= 500) {
    console.error('[ERROR]', err);
  }

  return sendResponse(res, statusCode, {
    success: false,
    message,
    data: null,
    meta: null,
  });
};

module.exports = errorHandler;
