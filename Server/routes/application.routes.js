const express = require("express");
const router = express.Router();
const {
  createApplication,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
} = require("../controllers/application.controller.js");

const { protect, authorize } = require("../middleware/auth.middleware.js");

// --- Applicant-only Routes ---

// Route for an applicant to submit a new application
// 1. `protect`: Confirms the user is logged in.
// 2. `authorize('Applicant')`: Confirms the user's role is 'Applicant'.
router.route("/apply").post(protect, authorize("Applicant"), createApplication);

// Route for an applicant to view all of their own submitted applications
router
  .route("/my-applications")
  .get(protect, authorize("Applicant"), getMyApplications);

// --- Employer-only Routes ---

// Route for an employer to view all applications for a specific job they posted
router
  .route("/job/:jobId")
  .get(protect, authorize("Employer"), getJobApplications);

// Route for an employer to update the status of a specific application
router
  .route("/job/:id")
  .put(protect, authorize("Employer"), updateApplicationStatus);

module.exports = router;
