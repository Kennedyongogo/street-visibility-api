const { Trip, PhotoSubmission, Driver } = require("../models");

const getSummary = async () => {
  const [tripCount, photoCount, driverCount] = await Promise.all([
    Trip.count(),
    PhotoSubmission.count(),
    Driver.count(),
  ]);

  return {
    totalTrips: tripCount,
    totalPhotos: photoCount,
    totalDrivers: driverCount,
  };
};

module.exports = {
  getSummary,
};
