const { StatusCodes } = require('http-status-codes');
const { FlightsService } = require('../services');
const { SuccessResponse, ErrorResponse } = require('../utils/common');

/**
 * POST : /flights
 * req.body : { flightNumber: abc, airplaneId: 1, departureAirportId: 1, arrivalAirportId: 2, arrivalTime: date, departureTime: date, price: 1000, boardingGate: A1, totalSeats: 100 }
 */
const createFlight = async (req, res) => {
  try {
    const flight = await FlightsService.createFlight({
      flightNumber: req.body.flightNumber,
      airplaneId: req.body.airplaneId,
      departureAirportId: req.body.departureAirportId,
      arrivalAirportId: req.body.arrivalAirportId,
      arrivalTime: req.body.arrivalTime,
      departureTime: req.body.departureTime,
      price: req.body.price,
      boardingGate: req.body.boardingGate,
      totalSeats: req.body.totalSeats,
    });
    SuccessResponse.data = flight;
    return res.status(StatusCodes.CREATED).json(SuccessResponse);
  } catch (error) {
    ErrorResponse.error = error;
    return res.status(error.statusCode).json(ErrorResponse);
  }
};

/**
 * GET : /flights
 * req.body : {}
 */
const getFlights = async (req, res) => {
  try {
    const flights = await FlightsService.getFlights(req.query);
    SuccessResponse.data = flights;
    return res.status(StatusCodes.OK).json(SuccessResponse);
  } catch (error) {
    ErrorResponse.error = error;
    return res.status(error.statusCode).json(ErrorResponse);
  }
};

/**
 * GET : /flights/:id
 * req.body : {}
 */
const getFlight = async (req, res) => {
  try {
    const flight = await FlightsService.getFlight(req.params.id);
    SuccessResponse.data = flight;
    return res.status(StatusCodes.OK).json(SuccessResponse);
  } catch (error) {
    ErrorResponse.error = error;
    return res.status(error.statusCode).json(ErrorResponse);
  }
};

/**
 * DELETE : /flights/:id
 * req.body : {}
 */
const deleteFlight = async (req, res) => {
  try {
    const flight = await FlightsService.deleteFlight(req.params.id);
    SuccessResponse.data = flight;
    return res.status(StatusCodes.OK).json(SuccessResponse);
  } catch (error) {
    ErrorResponse.error = error;
    return res.status(error.statusCode).json(ErrorResponse);
  }
};

const updateFlight = async (req, res) => {
  try {
    const flight = await FlightsService.updateFlight(req.params.id, req.body);
    SuccessResponse.data = flight;
    return res.status(StatusCodes.OK).json(SuccessResponse);
  } catch (error) {
    ErrorResponse.error = error;
    return res.status(error.statusCode).json(ErrorResponse);
  }
};

const updateTotalSeats = async (req, res) => {
  try {
    const flight = await FlightsService.updateTotalSeats({
      flightId: req.params.id,
      seats: req.body.seats,
      dec: req.body.dec,
    });
    SuccessResponse.data = flight;
    return res.status(StatusCodes.OK).json(SuccessResponse);
  } catch (error) {
    ErrorResponse.error = error;
    return res.status(error.statusCode).json(ErrorResponse);
  }
};

module.exports = {
  createFlight,
  getFlights,
  getFlight,
  deleteFlight,
  updateFlight,
  updateTotalSeats,
};
