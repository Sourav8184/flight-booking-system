const { StatusCodes } = require('http-status-codes');
const { ErrorResponse } = require('../utils/common');
const AppError = require('../utils/errors/app-error');

function validateCreateRequest(req, res, next) {
  ErrorResponse.message = 'Failed to create seat';
  const errors = [];

  if (!req.body.row) {
    errors.push('Seat row is not found in the incoming request');
  }
  if (!req.body.col) {
    errors.push('Seat column is not found in the incoming request');
  }
  if (!req.body.airplaneId) {
    errors.push('Airplane ID is not found in the incoming request');
  }
  if (!req.body.type) {
    errors.push('Seat type is not found in the incoming request');
  }

  if (errors.length > 0) {
    ErrorResponse.error = new AppError(errors, StatusCodes.BAD_REQUEST);
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }

  next();
}

module.exports = {
  validateCreateRequest,
};
