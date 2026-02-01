const express = require("express");
const { authenticateToken } = require("../middleware/auth");
const { requireRole } = require("../middleware/role");
const { getMe, getStats } = require("../controllers/driverController");

const router = express.Router();

router.get("/me", authenticateToken, requireRole("driver"), getMe);
router.get("/stats", authenticateToken, requireRole("driver"), getStats);

module.exports = router;
