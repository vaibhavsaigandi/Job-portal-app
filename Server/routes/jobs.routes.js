const express = require("express");

const {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
} = require("../controllers/jobs.controller.js");

const { protect, authorize } = require("../middleware/auth.middleware.js");

const router = express.Router();

//---Public routes---
router.route("/").get(getAllJobs);
router.route("/:id").get(getJobById);

//Protected routes
router.route("/createJob").post(protect, authorize("Employer"), createJob);
router.route("/updateJob/:id").put(protect, authorize("Employer"), updateJob);
router
  .route("/deleteJob/:id")
  .delete(protect, authorize("Employer"), deleteJob);

module.exports = router;
