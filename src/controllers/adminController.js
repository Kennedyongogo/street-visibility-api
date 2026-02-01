const { User, Driver, Trip, PhotoSubmission } = require("../models");

const listDrivers = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const offset = (pageNum - 1) * limitNum;

    const { count, rows } = await Driver.findAndCountAll({
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "full_name", "email", "phone", "role", "is_active"],
        },
      ],
      order: [["createdAt", "DESC"]],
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
    console.error("List drivers error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching drivers",
    });
  }
};

const listTrips = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const offset = (pageNum - 1) * limitNum;

    const { count, rows } = await Trip.findAndCountAll({
      include: [
        {
          model: Driver,
          as: "driver",
          include: [
            {
              model: User,
              as: "user",
              attributes: ["id", "full_name", "email", "phone"],
            },
          ],
        },
      ],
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
    console.error("List trips error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching trips",
    });
  }
};

const listPhotos = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const offset = (pageNum - 1) * limitNum;

    const { count, rows } = await PhotoSubmission.findAndCountAll({
      include: [
        {
          model: Driver,
          as: "driver",
          include: [
            {
              model: User,
              as: "user",
              attributes: ["id", "full_name", "email", "phone"],
            },
          ],
        },
      ],
      order: [["captured_at", "DESC"]],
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
    console.error("List photos error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching photos",
    });
  }
};

const verifyPhoto = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be approved or rejected",
      });
    }

    const photo = await PhotoSubmission.findByPk(id);
    if (!photo) {
      return res.status(404).json({
        success: false,
        message: "Photo submission not found",
      });
    }

    await photo.update({ status });

    return res.status(200).json({
      success: true,
      message: "Photo status updated",
      data: photo,
    });
  } catch (error) {
    console.error("Verify photo error:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating photo status",
    });
  }
};

module.exports = {
  listDrivers,
  listTrips,
  listPhotos,
  verifyPhoto,
};
