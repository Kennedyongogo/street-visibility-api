const { Driver, Trip, PhotoSubmission, User } = require("../models");
const { Op } = require("sequelize");

const getMe = async (req, res) => {
  try {
    const driver = await Driver.findOne({
      where: { user_id: req.userId },
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "full_name", "email", "phone", "role"],
        },
      ],
    });

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: driver,
    });
  } catch (error) {
    console.error("Get driver profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching driver profile",
    });
  }
};

const getStats = async (req, res) => {
  try {
    const driver = await Driver.findOne({ where: { user_id: req.userId } });
    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver profile not found",
      });
    }

    const [tripCount, totalDistance, photoCount] = await Promise.all([
      Trip.count({ where: { driver_id: driver.id } }),
      Trip.sum("total_distance", { where: { driver_id: driver.id } }),
      PhotoSubmission.count({ where: { driver_id: driver.id } }),
    ]);

    const activeTrips = await Trip.count({
      where: { driver_id: driver.id, status: "active" },
    });

    return res.status(200).json({
      success: true,
      data: {
        totalTrips: tripCount,
        totalDistance: Number(totalDistance || 0),
        totalPhotos: photoCount,
        activeTrips,
      },
    });
  } catch (error) {
    console.error("Get driver stats error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching driver stats",
    });
  }
};

module.exports = {
  getMe,
  getStats,
};
