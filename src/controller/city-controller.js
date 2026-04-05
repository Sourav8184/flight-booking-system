const { StatusCodes } = require('http-status-codes');
const { CityService } = require('../services');
const { SuccessResponse } = require('../utils/common');

/**
 * POST : /cities
 * req.body : { name: abc }
 */
const createCity = async (req, res, next) => {
  try {
    const city = await CityService.createCity({
      name: req.body.name,
    });
    return res
      .status(StatusCodes.CREATED)
      .json(new SuccessResponse(city, 'City created successfully', StatusCodes.CREATED));
  } catch (error) {
    next(error);
  }
};

/**
 * GET : /cities
 * req.body : {}
 */
const getCities = async (req, res, next) => {
  try {
    const city = await CityService.getAllCities();
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(city, 'Cities retrieved successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

/**
 * GET : /cities
 * req.body : {}
 */
const getCity = async (req, res, next) => {
  try {
    const city = await CityService.getCity(req.params.id);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(city, 'City retrieved successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE : /cities/:id
 * req.body : {}
 */
const deleteCity = async (req, res, next) => {
  try {
    const city = await CityService.deleteCity(req.params.id);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(city, 'City deleted successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

const updateCity = async (req, res, next) => {
  try {
    const city = await CityService.updateCity(req.params.id, req.body);
    return res
      .status(StatusCodes.OK)
      .json(new SuccessResponse(city, 'City updated successfully', StatusCodes.OK));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCity,
  getCities,
  getCity,
  deleteCity,
  updateCity,
};
