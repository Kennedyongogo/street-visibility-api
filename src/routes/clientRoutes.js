const express = require("express");
const { authenticateToken } = require("../middleware/auth");
const { requireRole } = require("../middleware/role");
const { overview, movement, reports } = require("../controllers/clientController");

const router = express.Router();

router.get("/overview", authenticateToken, requireRole("client"), overview);
router.get("/movement", authenticateToken, requireRole("client"), movement);
router.get("/reports", authenticateToken, requireRole("client"), reports);

module.exports = router;
