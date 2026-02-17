const express = require("express");
const { register, login, refresh } = require("../controllers/authController");
const {
  validateRegister,
  validateLogin,
  validateRefresh,
} = require("../validations/auth.validation");

const router = express.Router();

router.post("/login", validateLogin, login);
router.post("/refresh", validateRefresh, refresh);
router.post("/register", validateRegister, register);

module.exports = router;
