const CrudRepository = require('./crud-repositories');
const { Flights, Airplane, Airport, City } = require('../models');
const { where } = require('sequelize');
const AppError = require('../utils/errors/app-error');
const { StatusCodes } = require('http-status-codes');

class FlightsRepository extends CrudRepository {
  constructor() {
    super(Flights);
  }

  /** 
  Explanation of destructuring:

  filter → everything
  order  → sorting
  rest   → where clause

  | JS            | SQL                                                         |
  | ------------- | ----------------------------------------------------------- |
  | `where: rest` | `WHERE departureAirportId='BOM' AND arrivalAirportId='DEL'` |
  | `order`       | `ORDER BY price ASC`                                        |

  */
  async getAllFlights(filter) {
    const { order, ...rest } = filter;
    const flights = await Flights.findAll({
      where: rest,
      order,
      include: [
        {
          model: Airplane,
          as: 'airplaneDetails',
          required: true,
        },
        {
          model: Airport,
          as: 'departureAirport',
          required: true,
          include: [
            {
              model: City,
              as: 'cityDetails',
              required: true,
            },
          ],
        },
        {
          model: Airport,
          as: 'arrivalAirport',
          required: true,
        },
      ],
    });
    return flights;
  }

  async updateRemainingSeats(flightId, seats, dec = true) {
    const flight = await Flights.findByPk(flightId);

    if (!flight) {
      throw new AppError('Flight not found from the given id', StatusCodes.NOT_FOUND);
    }

    const shouldDecrement = dec === true || dec === 1 || dec === '1' || dec === 'true';

    if (shouldDecrement) {
      await flight.decrement('totalSeats', { by: seats });
    } else {
      await flight.increment('totalSeats', { by: seats });
    }
    await flight.reload();
    return flight;
  }
}

module.exports = FlightsRepository;
