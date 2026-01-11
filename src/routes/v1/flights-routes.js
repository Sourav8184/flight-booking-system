const { FlightsController } = require('../../controller');
const { FlightsMiddlewares } = require('../../middlewares');
const express = require('express');
const router = express.Router();

router.post('/', FlightsMiddlewares.validateCreateRequest, FlightsController.createFlight);
router.get('/', FlightsController.getFlights);
router.get('/:id', FlightsController.getFlight);
router.delete('/:id', FlightsController.deleteFlight);
router.patch('/:id', FlightsController.updateFlight);
router.patch(
  '/:id/seats',
  FlightsMiddlewares.validateUpdateSeatsRequest,
  FlightsController.updateTotalSeats,
);

module.exports = router;
