const { StatusCodes } = require('http-status-codes');
const { FlightsService } = require('../services');
const { SuccessResponse } = require('../utils/common');

/**
 * POST : /flights
 * req.body : { flightNumber: abc, airplaneId: 1, departureAirportId: 1, arrivalAirportId: 2, arrivalTime: date, departureTime: date, price: 1000, boardingGate: A1, totalSeats: 100 }
 */
const createFlight = async (req, res, next) => {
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
    return res
      .status(StatusCodes.CREATED)
      .json(new SuccessResponse(flight, 'Flight created successfully', StatusCodes.CREATED));
  } catch (error) {
    next(error);
  }
};

/**
 * GET : /flights
 * req.body : {}
 */
const getFlights = async (req, res, next) => {
  try {
    const flights = await FlightsService.getFlights(req.query);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(flights, 'Flights retrieved successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

/**
 * GET : /flights/:id
 * req.body : {}
 */
const getFlight = async (req, res, next) => {
  try {
    const flight = await FlightsService.getFlight(req.params.id);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(flight, 'Flight retrieved successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE : /flights/:id
 * req.body : {}
 */
const deleteFlight = async (req, res, next) => {
  try {
    const flight = await FlightsService.deleteFlight(req.params.id);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(flight, 'Flight deleted successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

const updateFlight = async (req, res, next) => {
  try {
    const flight = await FlightsService.updateFlight(req.params.id, req.body);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(flight, 'Flight updated successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

const updateTotalSeats = async (req, res, next) => {
  try {
    const flight = await FlightsService.updateTotalSeats({
      flightId: req.params.id,
      seats: req.body.seats,
      dec: req.body.dec,
    });
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(flight, 'Flight seats updated successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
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
