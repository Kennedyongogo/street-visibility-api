const validatePhotoSubmit = (req, res, next) => {
  const { captured_at, latitude, longitude } = req.body;

  if (captured_at && Number.isNaN(Date.parse(captured_at))) {
    return res.status(400).json({
      success: false,
      message: "Invalid captured_at",
    });
  }

  if (latitude !== undefined && Number.isNaN(Number(latitude))) {
    return res.status(400).json({
      success: false,
      message: "Invalid latitude",
    });
  }

  if (longitude !== undefined && Number.isNaN(Number(longitude))) {
    return res.status(400).json({
      success: false,
      message: "Invalid longitude",
    });
  }

  next();
};

module.exports = {
  validatePhotoSubmit,
};
