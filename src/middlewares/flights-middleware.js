const { StatusCodes } = require('http-status-codes');
const { ErrorResponse } = require('../utils/common');
const AppError = require('../utils/errors/app-error');

function validateCreateRequest(req, res, next) {
  ErrorResponse.message = 'Failed to create flight';
  ErrorResponse.error = new AppError(
    [
      'Flight number, airplaneId, departureAirportId, arrivalAirportId, arrivalTime, departureTime, price, and totalSeats are required in the incoming request',
    ],
    StatusCodes.BAD_REQUEST,
  );

  if (
    !req.body.flightNumber ||
    !req.body.airplaneId ||
    !req.body.departureAirportId ||
    !req.body.arrivalAirportId ||
    !req.body.arrivalTime ||
    !req.body.departureTime ||
    !req.body.price ||
    !req.body.totalSeats
  ) {
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }

  next();
}

function validateUpdateSeatsRequest(req, res, next) {
  ErrorResponse.message = 'Failed to update total seats';
  ErrorResponse.error = new AppError(
    ['Seats are required in the incoming request'],
    StatusCodes.BAD_REQUEST,
  );

  if (!req.body.seats) {
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }

  next();
}

module.exports = {
  validateCreateRequest,
  validateUpdateSeatsRequest,
};
