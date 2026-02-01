const calculateAverageSpeed = (distanceKm, durationSeconds) => {
  if (!durationSeconds || durationSeconds <= 0) {
    return 0;
  }
  const hours = durationSeconds / 3600;
  return Number((distanceKm / hours).toFixed(2));
};

module.exports = {
  calculateAverageSpeed,
};
