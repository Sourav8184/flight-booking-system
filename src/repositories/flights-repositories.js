const CrudRepository = require('./crud-repositories');
const { Flights, Airplane, Airport, City } = require('../models');
const { where } = require('sequelize');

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
}

module.exports = FlightsRepository;
