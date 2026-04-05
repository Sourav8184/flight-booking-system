const { StatusCodes } = require('http-status-codes');
const { AirplaneService } = require('../services');
const { SuccessResponse } = require('../utils/common');

/**
 * POST : /airplanes
 * req.body : { modelNumber: abc, capacity: 123 }
 */
const createAirplane = async (req, res, next) => {
  try {
    const airplane = await AirplaneService.createAirplane({
      modelNumber: req.body.modelNumber,
      capacity: req.body.capacity,
    });
    return res
      .status(StatusCodes.CREATED)
      .json(new SuccessResponse(airplane, 'Airplane created successfully', StatusCodes.CREATED));
  } catch (error) {
    next(error);
  }
};

/**
 * GET : /airplanes
 * req.body : {}
 */
const getAirplanes = async (req, res, next) => {
  try {
    const airplanes = await AirplaneService.getAirplanes();
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(airplanes, 'Airplanes retrieved successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

/**
 * GET : /airplanes/:id
 * req.body : {}
 */
const getAirplane = async (req, res, next) => {
  try {
    const airplane = await AirplaneService.getAirplane(req.params.id);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(airplane, 'Airplane retrieved successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE : /airplanes/:id
 * req.body : {}
 */
const deleteAirplane = async (req, res, next) => {
  try {
    const airplane = await AirplaneService.deleteAirplane(req.params.id);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(airplane, 'Airplane deleted successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

const updateAirplane = async (req, res, next) => {
  try {
    const airplane = await AirplaneService.updateAirplane(req.params.id, req.body);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(airplane, 'Airplane updated successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAirplane,
  getAirplanes,
  getAirplane,
  deleteAirplane,
  updateAirplane,
};
