const { SeatRepository } = require('../repositories');
const AppError = require('../utils/errors/app-error');
const { StatusCodes } = require('http-status-codes');

const seatRepository = new SeatRepository();

async function createSeat(data) {
  try {
    const seat = await seatRepository.create(data);
    return seat;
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
    throw new AppError('Cannot create a new seat object', StatusCodes.BAD_REQUEST);
  }
}

async function getAllSeats() {
  try {
    const seat = await seatRepository.getAll();
    return seat;
  } catch (error) {
    throw new AppError('Cannot fetch data of all the seats', StatusCodes.BAD_REQUEST);
  }
}

async function getSeat(id) {
  try {
    const seat = await seatRepository.get(id);
    return seat;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError('The seat you requested to get is not found', StatusCodes.NOT_FOUND);
    }
    throw new AppError('Cannot fetch data of the seat', StatusCodes.BAD_REQUEST);
  }
}

async function deleteSeat(id) {
  try {
    const seat = await seatRepository.delete(id);
    return seat;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError('The seat you requested to delete is not found', StatusCodes.NOT_FOUND);
    }
    throw new AppError('Cannot delete the seat', StatusCodes.BAD_REQUEST);
  }
}

async function updateSeat(id, data) {
  try {
    const seat = await seatRepository.update(id, data);
    return seat;
  } catch (error) {
    if (error.statusCode == StatusCodes.NOT_FOUND) {
      throw new AppError('The seat you requested to update is not found', StatusCodes.NOT_FOUND);
    }
    throw new AppError('Cannot update the seat', StatusCodes.BAD_REQUEST);
  }
}

module.exports = {
  createSeat,
  getAllSeats,
  getSeat,
  deleteSeat,
  updateSeat,
};
