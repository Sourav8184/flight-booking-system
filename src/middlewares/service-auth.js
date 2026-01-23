const { StatusCodes } = require('http-status-codes');

const verifyServiceKey = (req, res, next) => {
  const serviceKey = req.headers['x-service-key'];

  if (!serviceKey) {
    return res.status(StatusCodes.UNAUTHORIZED).json({
      success: false,
      message: 'Service key missing',
    });
  }

  if (serviceKey !== process.env.BOOKING_SERVICE_KEY) {
    return res.status(StatusCodes.FORBIDDEN).json({
      success: false,
      message: 'Invalid service key',
    });
  }

  next();
};

module.exports = { verifyServiceKey };
