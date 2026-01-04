const { AirportController } = require('../../controller');
const { AirportMiddlewares } = require('../../middlewares');
const express = require('express');
const router = express.Router();

router.post('/', AirportMiddlewares.validateCreateRequest, AirportController.createAirport);
router.get('/', AirportController.getAirports);
router.get('/:id', AirportController.getAirport);
router.delete('/:id', AirportController.deleteAirport);
router.patch('/:id', AirportController.updateAirport);

module.exports = router;
