const { Trip, PhotoSubmission, Driver, LocationPoint } = require("../models");
const { Op } = require("sequelize");

const overview = async (req, res) => {
  try {
    const [tripCount, photoCount, driverCount] = await Promise.all([
      Trip.count(),
      PhotoSubmission.count(),
      Driver.count(),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totalTrips: tripCount,
        totalPhotos: photoCount,
        totalDrivers: driverCount,
      },
    });
  } catch (error) {
    console.error("Client overview error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching overview",
    });
  }
};

const movement = async (req, res) => {
  try {
    const { trip_id, limit = 200 } = req.query;
    if (!trip_id) {
      return res.status(400).json({
        success: false,
        message: "trip_id is required",
      });
    }

    const points = await LocationPoint.findAll({
      where: { trip_id },
      order: [["recorded_at", "ASC"]],
      limit: parseInt(limit),
    });

    return res.status(200).json({
      success: true,
      data: points,
    });
  } catch (error) {
    console.error("Client movement error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching movement",
    });
  }
};

const reports = async (req, res) => {
  try {
    const { start_date, end_date } = req.query;
    const whereClause = {};

    if (start_date || end_date) {
      whereClause.captured_at = {};
      if (start_date) {
        whereClause.captured_at[Op.gte] = new Date(start_date);
      }
      if (end_date) {
        whereClause.captured_at[Op.lte] = new Date(end_date);
      }
    }

    const photoCount = await PhotoSubmission.count({ where: whereClause });
    return res.status(200).json({
      success: true,
      data: {
        totalPhotoSubmissions: photoCount,
      },
    });
  } catch (error) {
    console.error("Client reports error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching reports",
    });
  }
};

module.exports = {
  overview,
  movement,
  reports,
};
