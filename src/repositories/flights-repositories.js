const CrudRepository = require('./crud-repositories');
const { Flights, Airplane, Airport, City } = require('../models');
const { where } = require('sequelize');
const AppError = require('../utils/errors/app-error');
const { StatusCodes } = require('http-status-codes');
const db = require('../models');
const { addRowLockOnFlights } = require('./queries');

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
    // Behind the scenes, Sequelize runs: BEGIN;
    // Start a new transaction (safe isolated session)
    // Sequelize gets one dedicated DB connection
    // All queries with { transaction } use that same connection
    const transaction = await db.sequelize.transaction();

    try {
      // Behind the scenes: SELECT * FROM flights WHERE id = ? FOR UPDATE;
      // Reads the row
      // 🔒 Locks the row so others cannot update it until this transaction ends
      const flight = await Flights.findByPk(flightId, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });

      if (!flight) {
        throw new AppError('Flight not found from the given id', StatusCodes.NOT_FOUND);
      }

      const shouldDecrement = dec === true || dec === 1 || dec === '1' || dec === 'true';

      if (shouldDecrement) {
        // Behind the scenes SQL:UPDATE flights SET totalSeats = totalSeats - ? WHERE id = ?;
        // It updates the same locked row
        // No one else can change it during this time
        // If you do update without { transaction }, Sequelize may:
        // Use another connection
        // Run update outside your lock
        // ❌ Then locking becomes useless
        // So we pass transaction everywhere to keep everything connected.
        await flight.decrement('totalSeats', {
          by: seats,
          transaction,
        });
      } else {
        await flight.increment('totalSeats', {
          by: seats,
          transaction,
        });
      }
      // Sequelize runs: SELECT * FROM flights WHERE id = ?;
      // So you get fresh totalSeats before committing.
      await flight.reload({ transaction });
      // Behind the scenes: COMMIT;
      // Your seat update becomes permanent
      // 🔓 Row lock is released
      // Waiting transactions can now continue
      await transaction.commit();
      return flight;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}

module.exports = FlightsRepository;
