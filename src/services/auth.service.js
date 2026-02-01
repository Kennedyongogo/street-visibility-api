const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../models");
const config = require("../config/config");

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, role: user.role },
    config.jwtSecret,
    { expiresIn: "7d" }
  );
};

const authenticateUser = async (email, password) => {
  const user = await User.findOne({ where: { email } });
  if (!user || !user.is_active) {
    return null;
  }

  const isValid = await bcrypt.compare(password, user.password_hash);
  if (!isValid) {
    return null;
  }

  await user.update({ last_login: new Date() });
  return user;
};

module.exports = {
  generateToken,
  authenticateUser,
};
