'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addConstraint('Seats', {
      fields: ['airplaneId'],
      type: 'foreign key',
      name: 'fk_seat_airplane',
      references: {
        table: 'Airplanes',
        field: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint('Seats', 'fk_seat_airplane');
  },
};
