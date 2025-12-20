const express = require('express');
const { InfoController } = require('../../controller');
const AirplaneRouter = require('./airplane-routes');
const router = express.Router();

router.use('/airplanes', AirplaneRouter);
router.get('/info', InfoController.info);

module.exports = router;
