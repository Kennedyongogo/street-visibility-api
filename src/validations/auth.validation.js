const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  next();
};

const validateRefresh = (req, res, next) => {
  const token =
    req.body.token ||
    (req.header("Authorization") && req.header("Authorization").split(" ")[1]);

  if (!token) {
    return res.status(400).json({
      success: false,
      message: "Token is required",
    });
  }

  next();
};

module.exports = {
  validateLogin,
  validateRefresh,
};
