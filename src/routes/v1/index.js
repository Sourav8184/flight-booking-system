const express = require('express');
const { InfoController } = require('../../controller');
const AirplaneRouter = require('./airplane-routes');
const CityRouter = require('./city-routes');
const AirportRouter = require('./airport-routes');
const router = express.Router();

router.use('/airplanes', AirplaneRouter);
router.use('/cities', CityRouter);
router.use('/airports', AirportRouter);
router.get('/info', InfoController.info);

module.exports = router;
