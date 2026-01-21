const { SeatController } = require('../../controller');
const { SeatMiddlewares } = require('../../middlewares');
const { verifyToken, authorizeRole } = require('../../middlewares/auth-middleware');

const express = require('express');

const router = express.Router();

// Public - Get all seats for a flight
router.get('/', SeatController.getSeats);

// Public - Get seat by ID
router.get('/:id', SeatController.getSeat);

// Protected - Admin only
router.post(
  '/',
  verifyToken,
  authorizeRole('admin'),
  SeatMiddlewares.validateCreateRequest,
  SeatController.createSeat,
);
router.patch('/:id', verifyToken, authorizeRole('admin'), SeatController.updateSeat);
router.delete('/:id', verifyToken, authorizeRole('admin'), SeatController.deleteSeat);

module.exports = router;
