const express = require("express");
const { authenticateToken } = require("../middleware/auth");
const { requireRole } = require("../middleware/role");
const { summary, exportPdf } = require("../controllers/reportController");

const router = express.Router();

router.get("/summary", authenticateToken, requireRole("admin"), summary);
router.get("/export/pdf", authenticateToken, requireRole("admin"), exportPdf);

module.exports = router;
