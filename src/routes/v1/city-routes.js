const { CityController } = require('../../controller');
const { CityMiddlewares } = require('../../middlewares');
const { verifyToken, authorizeRole } = require('../../middlewares/auth-middleware');

const express = require('express');

const router = express.Router();

// Public - Get all cities
router.get('/', CityController.getCities);

// Public - Get city by ID
router.get('/:id', CityController.getCity);

// Protected - Admin only
router.post(
  '/',
  verifyToken,
  authorizeRole('admin'),
  CityMiddlewares.validateCreateRequest,
  CityController.createCity,
);
router.patch('/:id', verifyToken, authorizeRole('admin'), CityController.updateCity);
router.delete('/:id', verifyToken, authorizeRole('admin'), CityController.deleteCity);

module.exports = router;
