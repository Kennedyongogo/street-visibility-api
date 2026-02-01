const express = require("express");
const { authenticateToken } = require("../middleware/auth");
const { requireRole } = require("../middleware/role");
const {
  listDrivers,
  listTrips,
  listPhotos,
  verifyPhoto,
} = require("../controllers/adminController");

const router = express.Router();

router.get("/drivers", authenticateToken, requireRole("admin"), listDrivers);
router.get("/trips", authenticateToken, requireRole("admin"), listTrips);
router.get("/photos", authenticateToken, requireRole("admin"), listPhotos);
router.post(
  "/photos/:id/verify",
  authenticateToken,
  requireRole("admin"),
  verifyPhoto
);

module.exports = router;
