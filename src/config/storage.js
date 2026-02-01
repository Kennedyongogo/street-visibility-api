const path = require("path");

const localUploadsPath = path.join(__dirname, "..", "..", "uploads", "photos");

module.exports = {
  provider: process.env.STORAGE_PROVIDER || "local",
  bucket: process.env.STORAGE_BUCKET,
  localUploadsPath,
};
