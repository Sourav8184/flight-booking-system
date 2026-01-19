const { SeatController } = require('../../controller');
const { SeatMiddlewares } = require('../../middlewares');
const express = require('express');
const router = express.Router();

router.post('/', SeatMiddlewares.validateCreateRequest, SeatController.createSeat);
router.get('/', SeatController.getSeats);
router.get('/:id', SeatController.getSeat);
router.delete('/:id', SeatController.deleteSeat);
router.patch('/:id', SeatController.updateSeat);

module.exports = router;
