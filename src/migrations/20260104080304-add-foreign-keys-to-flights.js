'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Add foreign key for airplaneId
    await queryInterface.addConstraint('Flights', {
      fields: ['airplaneId'],
      type: 'foreign key',
      name: 'fk_flights_airplane',
      references: {
        table: 'Airplanes',
        field: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    });

    // Add foreign key for departureAirportId to Airports.code
    await queryInterface.addConstraint('Flights', {
      fields: ['departureAirportId'],
      type: 'foreign key',
      name: 'fk_flights_departure_airport',
      references: {
        table: 'Airports',
        field: 'code',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    });

    // Add foreign key for arrivalAirportId to Airports.code
    await queryInterface.addConstraint('Flights', {
      fields: ['arrivalAirportId'],
      type: 'foreign key',
      name: 'fk_flights_arrival_airport',
      references: {
        table: 'Airports',
        field: 'code',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    });
  },

  async down(queryInterface, Sequelize) {
    // Remove foreign keys
    await queryInterface.removeConstraint('Flights', 'fk_flights_airplane');
    await queryInterface.removeConstraint('Flights', 'fk_flights_departure_airport');
    await queryInterface.removeConstraint('Flights', 'fk_flights_arrival_airport');
  },
};
