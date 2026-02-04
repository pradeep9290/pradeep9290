const fareRules = {
  baseFare: 10,
  minFare: 20,
  perKm: {
    bike: 8,
    auto: 12
  }
};

const poolingRules = {
  pickupRadiusKm: 1,
  dropRadiusKm: 2,
  maxExtraEtaMin: 5
};

module.exports = {
  fareRules,
  poolingRules
};
