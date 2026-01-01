const { CityRepository } = require('../repositories');
const AppError = require('../utils/errors/app-error');
const { StatusCodes } = require('http-status-codes');

const cityRepository = new CityRepository();

async function createCity(data) {
  try {
    const city = await cityRepository.create(data);
    return city;
  } catch (error) {
    console.log(error);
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
    throw new AppError('Cannot create a new city object', StatusCodes.BAD_REQUEST);
  }
}

async function getAllCities() {
  try {
    const city = await cityRepository.getAll();
    return city;
  } catch (error) {
    throw new AppError('Cannot fetch data of all the cities', StatusCodes.BAD_REQUEST);
  }
}

async function getCity(id) {
  try {
    const city = await cityRepository.get(id);
    return city;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError('The city you requested to get is not found', StatusCodes.NOT_FOUND);
    }
    throw new AppError('Cannot fetch data of the city', StatusCodes.BAD_REQUEST);
  }
}

async function deleteCity(id) {
  try {
    const city = await cityRepository.delete(id);
    return city;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError('The city you requested to delete is not found', StatusCodes.NOT_FOUND);
    }
    throw new AppError('Cannot delete the city', StatusCodes.BAD_REQUEST);
  }
}

async function updateCity(id, data) {
  try {
    const city = await cityRepository.update(id, data);
    return city;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError('The city you requested to update is not found', StatusCodes.NOT_FOUND);
    }
    throw new AppError('Cannot update the city', StatusCodes.BAD_REQUEST);
  }
}

module.exports = {
  createCity,
  getAllCities,
  getCity,
  deleteCity,
  updateCity,
};
