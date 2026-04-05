const { StatusCodes } = require('http-status-codes');
const { SeatService } = require('../services');
const { SuccessResponse } = require('../utils/common');

/**
 * POST : /seats
 * req.body : { row, col, airplaneId, type }
 */
const createSeat = async (req, res, next) => {
  try {
    const seat = await SeatService.createSeat({
      row: req.body.row,
      col: req.body.col,
      airplaneId: req.body.airplaneId,
      type: req.body.type,
    });
    return res
      .status(StatusCodes.CREATED)
      .json(new SuccessResponse(seat, 'Seat created successfully', StatusCodes.CREATED));
  } catch (error) {
    next(error);
  }
};

/**
 * GET : /seats
 * req.body : {}
 */
const getSeats = async (req, res, next) => {
  try {
    const seat = await SeatService.getAllSeats();
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(seat, 'Seats retrieved successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

/**
 * GET : /seats/:id
 * req.body : {}
 */
const getSeat = async (req, res, next) => {
  try {
    const seat = await SeatService.getSeat(req.params.id);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(seat, 'Seat retrieved successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE : /seats/:id
 * req.body : {}
 */
const deleteSeat = async (req, res, next) => {
  try {
    const seat = await SeatService.deleteSeat(req.params.id);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(seat, 'Seat deleted successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH : /seats/:id
 * req.body : { row, col, airplaneId, type }
 */
const updateSeat = async (req, res, next) => {
  try {
    const seat = await SeatService.updateSeat(req.params.id, req.body);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(seat, 'Seat updated successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSeat,
  getSeats,
  getSeat,
  deleteSeat,
  updateSeat,
};
