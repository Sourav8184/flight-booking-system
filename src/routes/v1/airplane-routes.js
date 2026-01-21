const { AirplaneController } = require('../../controller');
const { AirplaneMiddlewares } = require('../../middlewares');
const { verifyToken, authorizeRole } = require('../../middlewares/auth-middleware');

const express = require('express');

const router = express.Router();

// Public - Get all airplanes
router.get('/', AirplaneController.getAirplanes);

// Public - Get airplane by ID
router.get('/:id', AirplaneController.getAirplane);

// Protected - Admin only
router.post(
  '/',
  verifyToken,
  authorizeRole('admin'),
  AirplaneMiddlewares.validateCreateRequest,
  AirplaneController.createAirplane,
);
router.patch('/:id', verifyToken, authorizeRole('admin'), AirplaneController.updateAirplane);
router.delete('/:id', verifyToken, authorizeRole('admin'), AirplaneController.deleteAirplane);

module.exports = router;
