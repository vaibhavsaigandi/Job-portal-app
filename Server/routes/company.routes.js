const express = require("express");
const {
  getCompanyById,
  createCompany,
  updateCompany,
  deleteCompany,
} = require("../controllers/companies.controller.js");

const { protect, authorize } = require("../middleware/auth.middleware.js");
const router = express.Router();

router
  .route("/createcompany")
  .post(protect, authorize("Employer"), createCompany);

router
  .route("/updatecompany/:id")
  .put(protect, authorize("Employer"), getCompanyById);

router.route("/getcompany/:id").get(getCompanyById);

module.exports = router;
