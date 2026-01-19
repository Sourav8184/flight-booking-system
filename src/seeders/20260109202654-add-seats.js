'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const airplaneIds = [8, 9, 10, 11, 12];
    const cols = ['A', 'B', 'C', 'D', 'E', 'F'];
    const rows = [1, 2];

    const seats = [];

    for (const airplaneId of airplaneIds) {
      for (const row of rows) {
        for (const col of cols) {
          seats.push({
            airplaneId,
            row,
            col,
            createdAt: new Date(),
            updatedAt: new Date(),
          });
        }
      }
    }

    await queryInterface.bulkInsert('Seats', seats);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Seats', {
      airplaneId: {
        [Sequelize.Op.in]: [8, 9, 10, 11, 12],
      },
    });
  },
};
