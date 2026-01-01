const { StatusCodes } = require('http-status-codes');
const { ErrorResponse } = require('../utils/common');
const AppError = require('../utils/errors/app-error');

function validateCreateRequest(req, res, next) {
  ErrorResponse.message = 'Failed to create city';
  ErrorResponse.error = new AppError(
    ['City name is not found in the incoming request'],
    StatusCodes.BAD_REQUEST,
  );

  if (!req.body.name) {
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }

  next();
}

module.exports = {
  validateCreateRequest,
};
