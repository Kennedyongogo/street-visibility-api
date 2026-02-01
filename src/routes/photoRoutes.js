const express = require("express");
const { authenticateToken } = require("../middleware/auth");
const { requireRole } = require("../middleware/role");
const { uploadPhoto, handleUploadError } = require("../middleware/upload");
const { submitPhoto, getMine } = require("../controllers/photoController");
const { validatePhotoSubmit } = require("../validations/photo.validation");

const router = express.Router();

router.post(
  "/submit",
  authenticateToken,
  requireRole("driver"),
  validatePhotoSubmit,
  uploadPhoto,
  handleUploadError,
  submitPhoto
);

router.get("/mine", authenticateToken, requireRole("driver"), getMine);

module.exports = router;
