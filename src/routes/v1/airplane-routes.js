const { AirplaneController } = require('../../controller');
const { AirplaneMiddlewares } = require('../../middlewares');

const express = require('express');

const router = express.Router();

router.post('/', AirplaneMiddlewares.validateCreateRequest, AirplaneController.createAirplane);
router.get('/', AirplaneController.getAirplanes);
router.get('/:id', AirplaneController.getAirplane);
router.delete('/:id', AirplaneController.deleteAirplane);

module.exports = router;
