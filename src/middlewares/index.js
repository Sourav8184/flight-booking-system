module.exports = {
  verifyToken: require('./auth-middleware'),
  authorizeRole: require('./auth-middleware'),
  AirplaneMiddlewares: require('./airplane-middleware'),
  CityMiddlewares: require('./city-middleware'),
  AirportMiddlewares: require('./airport-middleware'),
  FlightsMiddlewares: require('./flights-middleware'),
  SeatMiddlewares: require('./seat-middleware'),
  VerifyServiceKey: require('./service-auth'),
};
