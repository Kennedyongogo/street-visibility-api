const { Trip, LocationPoint } = require("../models");

const createTrip = async (data) => {
  return Trip.create(data);
};

const stopTrip = async (trip, updateData) => {
  return trip.update(updateData);
};

const addLocationPoint = async (data) => {
  return LocationPoint.create(data);
};

module.exports = {
  createTrip,
  stopTrip,
  addLocationPoint,
};
