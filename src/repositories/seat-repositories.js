const CrudRepository = require('./crud-repositories');
const { Seat } = require('../models');

class SeatRepository extends CrudRepository {
  constructor() {
    super(Seat);
  }
}

module.exports = SeatRepository;
