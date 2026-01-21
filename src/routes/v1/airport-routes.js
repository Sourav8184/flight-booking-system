const { AirportController } = require('../../controller');
const { AirportMiddlewares } = require('../../middlewares');
const { verifyToken, authorizeRole } = require('../../middlewares/auth-middleware');

const express = require('express');

const router = express.Router();

// Public - Get all airports
router.get('/', AirportController.getAirports);

// Public - Get airport by ID
router.get('/:id', AirportController.getAirport);

// Protected - Admin only
router.post(
  '/',
  verifyToken,
  authorizeRole('admin'),
  AirportMiddlewares.validateCreateRequest,
  AirportController.createAirport,
);
router.patch('/:id', verifyToken, authorizeRole('admin'), AirportController.updateAirport);
router.delete('/:id', verifyToken, authorizeRole('admin'), AirportController.deleteAirport);

module.exports = router;
