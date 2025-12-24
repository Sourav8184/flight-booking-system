const { AirplaneRepository } = require('../repositories');
const AppError = require('../utils/errors/app-error');
const { StatusCodes } = require('http-status-codes');

const airplaneRepository = new AirplaneRepository();

async function createAirplane(data) {
  try {
    const airplane = await airplaneRepository.create(data);
    return airplane;
  } catch (error) {
    if (error.name == 'SequelizeValidationError') {
      let explanation = [];
      error.errors.forEach((err) => {
        explanation.push(err.message);
      });
      throw new AppError(explanation, StatusCodes.BAD_REQUEST);
    }
    throw new AppError('Cannot create a new airplane object', StatusCodes.BAD_REQUEST);
  }
}

async function getAirplanes() {
  try {
    const airplane = await airplaneRepository.getAll();
    return airplane;
  } catch (error) {
    throw new AppError('Cannot fetch data of all the airplanes', StatusCodes.BAD_REQUEST);
  }
}

async function getAirplane(id) {
  try {
    const airplane = await airplaneRepository.get(id);
    return airplane;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError('The airplane you requested to get is not found', StatusCodes.NOT_FOUND);
    }
    throw new AppError('Cannot fetch data of the airplane', StatusCodes.BAD_REQUEST);
  }
}

async function deleteAirplane(id) {
  try {
    const response = await airplaneRepository.delete(id);
    return response;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError(
        'The airplane you requested to delete is not found',
        StatusCodes.NOT_FOUND,
      );
    }
    throw new AppError('Cannot delete the airplane', StatusCodes.BAD_REQUEST);
  }
}

async function updateAirplane(id, data) {
  try {
    const response = await airplaneRepository.update(id, data);
    return response;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError(
        'The airplane you requested to update is not found',
        StatusCodes.NOT_FOUND,
      );
    }
    throw new AppError('Cannot update the airplane', StatusCodes.BAD_REQUEST);
  }
}

module.exports = {
  createAirplane,
  getAirplanes,
  getAirplane,
  deleteAirplane,
  updateAirplane,
};
