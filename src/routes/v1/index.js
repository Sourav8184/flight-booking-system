const express = require('express');
const { InfoController } = require('../../controller');
const AirplaneRouter = require('./airplane-routes');
const CityRouter = require('./city-routes');
const router = express.Router();

router.use('/airplanes', AirplaneRouter);
router.use('/cities', CityRouter);
router.get('/info', InfoController.info);

module.exports = router;
