// server/routes/upload.routes.js

const express = require("express");
const router = express.Router();
const { generateUploadSignature } = require("../controllers/upload.controller");

// Import your authentication and authorization middleware
const { protect, authorize } = require("../middleware/auth.middleware");

// Define the route to get the signature.
// We protect it to ensure a user is logged in.
// We authorize it for the 'Applicant' role, because only applicants should be
// uploading resumes. An employer has no reason to call this endpoint.
// GET /api/upload/signature
router.get(
  "/signature",
  protect,
  authorize("Applicant"),
  generateUploadSignature
);

module.exports = router;
