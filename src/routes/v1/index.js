const express = require('express');
const { infoController } = require('../../controller');
const router = express.Router();

router.get('/', infoController.info);

module.exports = router;
