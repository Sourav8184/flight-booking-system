const { AirplaneController } = require('../../controller');
const { AirplaneMiddlewares } = require('../../middlewares');

const express = require('express');

const router = express.Router();

router.post('/', AirplaneMiddlewares.validateCreateRequest, AirplaneController.createAirplane);
router.get('/', AirplaneController.getAirplanes);

module.exports = router;
