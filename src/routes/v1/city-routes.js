const { CityController } = require('../../controller');
const { CityMiddlewares } = require('../../middlewares');
const express = require('express');
const router = express.Router();

router.post('/', CityMiddlewares.validateCreateRequest, CityController.createCity);

module.exports = router;
