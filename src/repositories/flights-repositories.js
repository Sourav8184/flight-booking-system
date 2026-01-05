const CrudRepository = require('./crud-repositories');
const { Flights } = require('../models');

class FlightsRepository extends CrudRepository {
  constructor() {
    super(Flights);
  }
}

module.exports = FlightsRepository;
