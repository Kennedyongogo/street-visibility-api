const express = require("express");
const { login, refresh } = require("../controllers/authController");
const { validateLogin, validateRefresh } = require("../validations/auth.validation");

const router = express.Router();

router.post("/login", validateLogin, login);
router.post("/refresh", validateRefresh, refresh);

module.exports = router;
