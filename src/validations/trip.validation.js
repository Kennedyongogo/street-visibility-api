const validateStartTrip = (req, res, next) => {
  const { start_time } = req.body;

  if (start_time && Number.isNaN(Date.parse(start_time))) {
    return res.status(400).json({
      success: false,
      message: "Invalid start_time",
    });
  }

  next();
};

const validateStopTrip = (req, res, next) => {
  const { trip_id, end_time } = req.body;

  if (!trip_id) {
    return res.status(400).json({
      success: false,
      message: "trip_id is required",
    });
  }

  if (end_time && Number.isNaN(Date.parse(end_time))) {
    return res.status(400).json({
      success: false,
      message: "Invalid end_time",
    });
  }

  next();
};

const validateLocation = (req, res, next) => {
  const { trip_id, latitude, longitude, recorded_at } = req.body;

  if (!trip_id || latitude === undefined || longitude === undefined) {
    return res.status(400).json({
      success: false,
      message: "trip_id, latitude, and longitude are required",
    });
  }

  if (recorded_at && Number.isNaN(Date.parse(recorded_at))) {
    return res.status(400).json({
      success: false,
      message: "Invalid recorded_at",
    });
  }

  next();
};

module.exports = {
  validateStartTrip,
  validateStopTrip,
  validateLocation,
};
