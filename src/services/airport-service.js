const { AirportRepository } = require('../repositories');
const AppError = require('../utils/errors/app-error');
const { StatusCodes } = require('http-status-codes');

const airportRepository = new AirportRepository();

async function createAirport(data) {
  try {
    const airport = await airportRepository.create(data);
    return airport;
  } catch (error) {
    if (error.name == 'SequelizeForeignKeyConstraintError') {
      throw new AppError(error.message, StatusCodes.BAD_REQUEST);
    }
    if (
      error.name == 'SequelizeUniqueConstraintError' ||
      error.name == 'SequelizeValidationError'
    ) {
      let explanation = [];
      error.errors.forEach((err) => {
        explanation.push(err.message);
      });
      throw new AppError(explanation, StatusCodes.BAD_REQUEST);
    }
    throw new AppError('Cannot create a new airport object', StatusCodes.BAD_REQUEST);
  }
}

async function getAirports() {
  try {
    const airport = await airportRepository.getAll();
    return airport;
  } catch (error) {
    throw new AppError('Cannot fetch data of all the airports', StatusCodes.BAD_REQUEST);
  }
}

async function getAirport(id) {
  try {
    const airport = await airportRepository.get(id);
    return airport;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError('The airport you requested to get is not found', StatusCodes.NOT_FOUND);
    }
    throw new AppError('Cannot fetch data of the airport', StatusCodes.BAD_REQUEST);
  }
}

async function deleteAirport(id) {
  try {
    const response = await airportRepository.delete(id);
    return response;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError('The airport you requested to delete is not found', StatusCodes.NOT_FOUND);
    }
    throw new AppError('Cannot delete the airport', StatusCodes.BAD_REQUEST);
  }
}

async function updateAirport(id, data) {
  try {
    const response = await airportRepository.update(id, data);
    return response;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError('The airport you requested to update is not found', StatusCodes.NOT_FOUND);
    }
    throw new AppError('Cannot update the airport', StatusCodes.BAD_REQUEST);
  }
}

module.exports = {
  createAirport,
  getAirports,
  getAirport,
  deleteAirport,
  updateAirport,
};
