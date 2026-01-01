const { CityController } = require('../../controller');
const { CityMiddlewares } = require('../../middlewares');
const express = require('express');
const router = express.Router();

router.post('/', CityMiddlewares.validateCreateRequest, CityController.createCity);
router.get('/', CityController.getCities);
router.get('/:id', CityController.getCity);
router.delete('/:id', CityController.deleteCity);
router.patch('/:id', CityController.updateCity);

module.exports = router;
