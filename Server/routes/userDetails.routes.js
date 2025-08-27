const express = require("express");
const router = express.Router();
const {
  getDetails,
  updateUserProfile,
} = require("../controllers/user.controller.js");

const { protect, authorize } = require("../middleware/auth.middleware.js");

router.route("/:id").get(getDetails);
router
  .route("/profileUpdate")
  .put(protect, authorize("Applicant", "Employer"), updateUserProfile);

module.exports = router;
