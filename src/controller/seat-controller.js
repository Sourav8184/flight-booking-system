const { StatusCodes } = require('http-status-codes');
const { SeatService } = require('../services');
const { SuccessResponse, ErrorResponse } = require('../utils/common');

/**
 * POST : /seats
 * req.body : { row, col, airplaneId, type }
 */
const createSeat = async (req, res) => {
  try {
    const seat = await SeatService.createSeat({
      row: req.body.row,
      col: req.body.col,
      airplaneId: req.body.airplaneId,
      type: req.body.type,
    });
    SuccessResponse.data = seat;
    return res.status(StatusCodes.CREATED).json(SuccessResponse);
  } catch (error) {
    ErrorResponse.error = error;
    return res.status(error.statusCode).json(ErrorResponse);
  }
};

/**
 * GET : /seats
 * req.body : {}
 */
const getSeats = async (req, res) => {
  try {
    const seat = await SeatService.getAllSeats();
    SuccessResponse.data = seat;
    return res.status(StatusCodes.OK).json(SuccessResponse);
  } catch (error) {
    ErrorResponse.error = error;
    return res.status(error.statusCode).json(ErrorResponse);
  }
};

/**
 * GET : /seats/:id
 * req.body : {}
 */
const getSeat = async (req, res) => {
  try {
    const seat = await SeatService.getSeat(req.params.id);
    SuccessResponse.data = seat;
    return res.status(StatusCodes.OK).json(SuccessResponse);
  } catch (error) {
    ErrorResponse.error = error;
    return res.status(error.statusCode).json(ErrorResponse);
  }
};

/**
 * DELETE : /seats/:id
 * req.body : {}
 */
const deleteSeat = async (req, res) => {
  try {
    const seat = await SeatService.deleteSeat(req.params.id);
    SuccessResponse.data = seat;
    return res.status(StatusCodes.OK).json(SuccessResponse);
  } catch (error) {
    ErrorResponse.error = error;
    return res.status(error.statusCode).json(ErrorResponse);
  }
};

/**
 * PATCH : /seats/:id
 * req.body : { row, col, airplaneId, type }
 */
const updateSeat = async (req, res) => {
  try {
    const seat = await SeatService.updateSeat(req.params.id, req.body);
    SuccessResponse.data = seat;
    return res.status(StatusCodes.OK).json(SuccessResponse);
  } catch (error) {
    ErrorResponse.error = error;
    return res.status(error.statusCode).json(ErrorResponse);
  }
};

module.exports = {
  createSeat,
  getSeats,
  getSeat,
  deleteSeat,
  updateSeat,
};
