const { FlightsRepository } = require('../repositories');
const AppError = require('../utils/errors/app-error');
const { StatusCodes } = require('http-status-codes');
const { validateFlightTimes } = require('../utils/helper/flight-time-validator');
const { buildFlightFilter } = require('../utils/helper/flight-filters');

const flightsRepository = new FlightsRepository();

async function createFlight(data) {
  try {
    validateFlightTimes(data.departureTime, data.arrivalTime);
    const flight = await flightsRepository.create(data);
    return flight;
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    if (
      error.name == 'SequelizeUniqueConstraintError' ||
      error.name == 'SequelizeValidationError' ||
      error.name == 'SequelizeForeignKeyConstraintError'
    ) {
      let explanation = [];
      error.errors.forEach((err) => {
        explanation.push(err.message);
      });
      throw new AppError(explanation, StatusCodes.BAD_REQUEST);
    }
    throw new AppError('Cannot create a new flight object', StatusCodes.BAD_REQUEST);
  }
}

async function getFlights(query) {
  const customFilter = buildFlightFilter(query);
  try {
    const flight = await flightsRepository.getAllFlights(customFilter);
    return flight;
  } catch (error) {
    throw new AppError('Cannot fetch data of all the flights', StatusCodes.BAD_REQUEST);
  }
}

async function getFlight(id) {
  try {
    const flight = await flightsRepository.get(id);
    return flight;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError('The flight you requested to get is not found', StatusCodes.NOT_FOUND);
    }
    throw new AppError('Cannot fetch data of the flight', StatusCodes.BAD_REQUEST);
  }
}

async function deleteFlight(id) {
  try {
    const response = await flightsRepository.delete(id);
    return response;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError('The flight you requested to delete is not found', StatusCodes.NOT_FOUND);
    }
    throw new AppError('Cannot delete the flight', StatusCodes.BAD_REQUEST);
  }
}

async function updateFlight(id, data) {
  try {
    const response = await flightsRepository.update(id, data);
    return response;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError('The flight you requested to update is not found', StatusCodes.NOT_FOUND);
    }
    throw new AppError('Cannot update the flight', StatusCodes.BAD_REQUEST);
  }
}

async function updateTotalSeats(data) {
  try {
    const response = await flightsRepository.updateRemainingSeats(
      data.flightId,
      data.seats,
      data.dec,
    );
    return response;
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }
    throw new AppError('Cannot update the total seats of the flight', StatusCodes.BAD_REQUEST);
  }
}

module.exports = {
  createFlight,
  getFlights,
  getFlight,
  deleteFlight,
  updateFlight,
  updateTotalSeats,
};
