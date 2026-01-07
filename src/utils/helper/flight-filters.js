const { Op } = require('sequelize');
const AppError = require('../errors/app-error');
const { StatusCodes } = require('http-status-codes');

function buildFlightFilter(query) {
  const customFilter = {};

  // trips=To-From  (e.g., DEL-BOM)
  if (query.trips) {
    [departureAirport, arrivalAirport] = query.trips.split('-');
    if (departureAirport === arrivalAirport) {
      throw new AppError(
        'Departure and arrival airports cannot be the same',
        StatusCodes.BAD_REQUEST,
      );
    }
    customFilter.departureAirportId = departureAirport;
    customFilter.arrivalAirportId = arrivalAirport;
  }

  // price= minPrice-maxPrice (e.g., 1000-5000)
  if (query.price) {
    [minPrice, maxPrice] = query.price.split('-');
    customFilter.price = {
      [Op.between]: [minPrice, maxPrice == undefined ? 20000 : maxPrice],
    };
  }

  if (query.travelers) {
    const travelers = parseInt(query.travelers);
    if (isNaN(travelers) || travelers <= 0) {
      throw new AppError('Number of travelers must be a positive integer', StatusCodes.BAD_REQUEST);
    }
    customFilter.totalSeats = {
      [Op.gte]: travelers,
    };
  }

  // date=YYYY-MM-DD
  if (query.date) {
    const date = query.date;
    const endingTripTime = ' 23:59:59';

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(date)) {
      throw new AppError('Date must be in format YYYY-MM-DD', StatusCodes.BAD_REQUEST);
    }

    customFilter.departureTime = {
      [Op.between]: [date, date + endingTripTime],
    };
  }

  if (query.sort) {
    const sortCriteria = query.sort.split(',');

    const sortFilter = sortCriteria.map((criteria) => {
      const [field, order] = criteria.split(':');
      return [field, order.toUpperCase()];
    });

    customFilter.order = sortFilter;
  }

  return customFilter;
}

module.exports = {
  buildFlightFilter,
};
