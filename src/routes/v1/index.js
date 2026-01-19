const express = require('express');
const { InfoController } = require('../../controller');
const AirplaneRouter = require('./airplane-routes');
const CityRouter = require('./city-routes');
const AirportRouter = require('./airport-routes');
const FlightsRouter = require('./flights-routes');
const SeatRouter = require('./seat-routes');
const router = express.Router();

router.use('/airplanes', AirplaneRouter);
router.use('/cities', CityRouter);
router.use('/airports', AirportRouter);
router.use('/flights', FlightsRouter);
router.use('/seats', SeatRouter);
router.get('/info', InfoController.info);

module.exports = router;
