const CrudRepository = require('./crud-repositories');
const { Flights } = require('../models');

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
    });
    return flights;
  }
}

module.exports = FlightsRepository;
