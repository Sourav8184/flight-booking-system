const { FlightsController } = require('../../controller');
const { FlightsMiddlewares, VerifyServiceKey } = require('../../middlewares');
const { verifyToken, authorizeRole } = require('../../middlewares/auth-middleware');

const express = require('express');

const router = express.Router();

// Public - Get all flights with optional filters
router.get('/', FlightsController.getFlights);

// Public - Get flight by ID
router.get('/:id', FlightsController.getFlight);

// Protected - Admin only
router.post(
  '/',
  verifyToken,
  authorizeRole('admin'),
  FlightsMiddlewares.validateCreateRequest,
  FlightsController.createFlight,
);
router.patch('/:id', verifyToken, authorizeRole('admin'), FlightsController.updateFlight);
router.delete('/:id', verifyToken, authorizeRole('admin'), FlightsController.deleteFlight);
router.patch(
  '/:id/seats',
  verifyToken,
  authorizeRole('admin'),
  FlightsMiddlewares.validateUpdateSeatsRequest,
  FlightsController.updateTotalSeats,
);

router.patch(
  '/:id/reserve-seats',
  VerifyServiceKey.verifyServiceKey,
  FlightsController.updateTotalSeats,
);

module.exports = router;
