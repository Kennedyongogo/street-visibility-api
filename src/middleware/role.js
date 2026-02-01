const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.userRole || !roles.includes(req.userRole)) {
      return res.status(403).json({
        success: false,
        message: "Access denied, insufficient permissions",
      });
    }
    next();
  };
};

module.exports = {
  requireRole,
};
