const express = require("express");
const { authenticateToken } = require("../middleware/auth");
const { requireRole } = require("../middleware/role");
const {
  startTrip,
  stopTrip,
  addLocation,
  history,
} = require("../controllers/tripController");
const {
  validateStartTrip,
  validateStopTrip,
  validateLocation,
} = require("../validations/trip.validation");

const router = express.Router();

router.post(
  "/start",
  authenticateToken,
  requireRole("driver"),
  validateStartTrip,
  startTrip
);
router.post(
  "/stop",
  authenticateToken,
  requireRole("driver"),
  validateStopTrip,
  stopTrip
);
router.post(
  "/location",
  authenticateToken,
  requireRole("driver"),
  validateLocation,
  addLocation
);
router.get("/history", authenticateToken, requireRole("driver"), history);

module.exports = router;
