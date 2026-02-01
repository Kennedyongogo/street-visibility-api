const path = require("path");
const { PhotoSubmission, Driver } = require("../models");
const { Op } = require("sequelize");

const getWeekRange = (date) => {
  const day = date.getDay();
  const diff = date.getDate() - day + (day === 0 ? -6 : 1);
  const start = new Date(date.setDate(diff));
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(start.getDate() + 7);
  return { start, end };
};

const getRelativeUploadPath = (filePath) => {
  const uploadsIndex = filePath.indexOf("uploads");
  if (uploadsIndex !== -1) {
    const relativePath = filePath.substring(uploadsIndex);
    return `/${relativePath.replace(/\\/g, "/")}`;
  }
  return `/uploads/${path.basename(filePath)}`;
};

const submitPhoto = async (req, res) => {
  try {
    const { latitude, longitude, captured_at, trip_id, image_url } = req.body;
    const driver = await Driver.findOne({ where: { user_id: req.userId } });

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver profile not found",
      });
    }

    const now = new Date();
    const { start, end } = getWeekRange(new Date(now));

    const existing = await PhotoSubmission.findOne({
      where: {
        driver_id: driver.id,
        captured_at: {
          [Op.gte]: start,
          [Op.lt]: end,
        },
      },
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Weekly submission already exists",
      });
    }

    let finalImageUrl = image_url || null;
    if (req.file && req.file.path) {
      finalImageUrl = getRelativeUploadPath(req.file.path);
    }

    if (!finalImageUrl) {
      return res.status(400).json({
        success: false,
        message: "Photo is required",
      });
    }

    const submission = await PhotoSubmission.create({
      driver_id: driver.id,
      trip_id: trip_id || null,
      image_url: finalImageUrl,
      captured_at: captured_at ? new Date(captured_at) : now,
      latitude: latitude ?? null,
      longitude: longitude ?? null,
      status: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Photo submitted",
      data: submission,
    });
  } catch (error) {
    console.error("Submit photo error:", error);
    return res.status(500).json({
      success: false,
      message: "Error submitting photo",
    });
  }
};

const getMine = async (req, res) => {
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

    const { count, rows } = await PhotoSubmission.findAndCountAll({
      where: { driver_id: driver.id },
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
    console.error("Get my photos error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching photos",
    });
  }
};

module.exports = {
  submitPhoto,
  getMine,
};
