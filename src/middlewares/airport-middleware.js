const { StatusCodes } = require('http-status-codes');
const { ErrorResponse } = require('../utils/common');
const AppError = require('../utils/errors/app-error');

function validateCreateRequest(req, res, next) {
  ErrorResponse.message = 'Failed to create airport';
  ErrorResponse.error = new AppError(
    ['Airport name, code, and cityId are required in the incoming request'],
    StatusCodes.BAD_REQUEST,
  );

  if (!req.body.name || !req.body.code || !req.body.cityId) {
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }

  next();
}

module.exports = {
  validateCreateRequest,
};
