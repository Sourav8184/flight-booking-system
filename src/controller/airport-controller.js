const { StatusCodes } = require('http-status-codes');
const { AirportService } = require('../services');
const { SuccessResponse } = require('../utils/common');

/**
 * POST : /airports
 * req.body : { name: abc, code: XYZ, address: addr, cityId: 1 }
 */
const createAirport = async (req, res, next) => {
  try {
    const airport = await AirportService.createAirport({
      name: req.body.name,
      code: req.body.code,
      address: req.body.address,
      cityId: req.body.cityId,
    });
    return res
      .status(StatusCodes.CREATED)
      .json(new SuccessResponse(airport, 'Airport created successfully', StatusCodes.CREATED));
  } catch (error) {
    next(error);
  }
};

/**
 * GET : /airports
 * req.body : {}
 */
const getAirports = async (req, res, next) => {
  try {
    const airports = await AirportService.getAirports();
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(airports, 'Airports retrieved successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

/**
 * GET : /airports/:id
 * req.body : {}
 */
const getAirport = async (req, res, next) => {
  try {
    const airport = await AirportService.getAirport(req.params.id);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(airport, 'Airport retrieved successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE : /airports/:id
 * req.body : {}
 */
const deleteAirport = async (req, res, next) => {
  try {
    const airport = await AirportService.deleteAirport(req.params.id);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(airport, 'Airport deleted successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

const updateAirport = async (req, res, next) => {
  try {
    const airport = await AirportService.updateAirport(req.params.id, req.body);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(airport, 'Airport updated successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAirport,
  getAirports,
  getAirport,
  deleteAirport,
  updateAirport,
};

module.exports = {
  createAirport,
  getAirports,
  getAirport,
  deleteAirport,
  updateAirport,
};
