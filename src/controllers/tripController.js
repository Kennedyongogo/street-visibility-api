const { Trip, LocationPoint, Driver } = require("../models");
const { Op } = require("sequelize");

const startTrip = async (req, res) => {
  try {
    const { vehicle_id, start_time } = req.body;
    const driver = await Driver.findOne({ where: { user_id: req.userId } });

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver profile not found",
      });
    }

    const activeTrip = await Trip.findOne({
      where: { driver_id: driver.id, status: "active" },
    });

    if (activeTrip) {
      return res.status(400).json({
        success: false,
        message: "Driver already has an active trip",
      });
    }

    const trip = await Trip.create({
      driver_id: driver.id,
      vehicle_id: vehicle_id || null,
      start_time: start_time ? new Date(start_time) : new Date(),
      status: "active",
    });

    return res.status(201).json({
      success: true,
      message: "Trip started",
      data: trip,
    });
  } catch (error) {
    console.error("Start trip error:", error);
    return res.status(500).json({
      success: false,
      message: "Error starting trip",
    });
  }
};

const stopTrip = async (req, res) => {
  try {
    const { trip_id, end_time, total_distance, average_speed } = req.body;
    const driver = await Driver.findOne({ where: { user_id: req.userId } });

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver profile not found",
      });
    }

    const trip = await Trip.findOne({
      where: {
        id: trip_id,
        driver_id: driver.id,
        status: "active",
      },
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Active trip not found",
      });
    }

    await trip.update({
      end_time: end_time ? new Date(end_time) : new Date(),
      total_distance: total_distance ?? trip.total_distance,
      average_speed: average_speed ?? trip.average_speed,
      status: "completed",
    });

    return res.status(200).json({
      success: true,
      message: "Trip stopped",
      data: trip,
    });
  } catch (error) {
    console.error("Stop trip error:", error);
    return res.status(500).json({
      success: false,
      message: "Error stopping trip",
    });
  }
};

const addLocation = async (req, res) => {
  try {
    const { trip_id, latitude, longitude, speed, recorded_at } = req.body;
    const driver = await Driver.findOne({ where: { user_id: req.userId } });

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver profile not found",
      });
    }

    const trip = await Trip.findOne({
      where: {
        id: trip_id,
        driver_id: driver.id,
        status: "active",
      },
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Active trip not found",
      });
    }

    const point = await LocationPoint.create({
      trip_id: trip.id,
      latitude,
      longitude,
      speed: speed ?? null,
      recorded_at: recorded_at ? new Date(recorded_at) : new Date(),
    });

    return res.status(201).json({
      success: true,
      message: "Location recorded",
      data: point,
    });
  } catch (error) {
    console.error("Add location error:", error);
    return res.status(500).json({
      success: false,
      message: "Error recording location",
    });
  }
};

const history = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const driver = await Driver.findOne({ where: { user_id: req.userId } });

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver profile not found",
      });
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const offset = (pageNum - 1) * limitNum;

    const { count, rows } = await Trip.findAndCountAll({
      where: { driver_id: driver.id },
      order: [["start_time", "DESC"]],
      limit: limitNum,
      offset,
    });

    return res.status(200).json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(count / limitNum),
      },
    });
  } catch (error) {
    console.error("Trip history error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching trip history",
    });
  }
};

module.exports = {
  startTrip,
  stopTrip,
  addLocation,
  history,
};
