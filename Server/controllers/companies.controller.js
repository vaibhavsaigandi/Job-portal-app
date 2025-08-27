// Import the Company and User models to interact with the database
const Company = require("../models/company.model");

// ==================================================================================
//   @desc    Get a single company profile by ID (Public)
//   @route   GET /api/companies/:id
//   @access  Public
// ==================================================================================
exports.getCompanyById = async (req, res) => {
  try {
    // Find the company by the ID provided in the URL parameters
    // .populate() will fetch the related employer's information, but we only select the 'name' field
    // for security and efficiency, avoiding sending the employer's email or other details.
    const company = await Company.findById(req.params.id).populate(
      "employer",
      "name"
    );

    if (!company) {
      return res
        .status(404)
        .json({ message: "Company not found with this ID." });
    }

    res.status(200).json({
      success: true,
      data: company,
    });
  } catch (error) {
    console.error("Error fetching company:", error);
    if (error.kind === "ObjectId") {
      return res
        .status(404)
        .json({ message: "Company not found, invalid ID format." });
    }
    res.status(500).json({ message: "Server error while fetching company." });
  }
};

// ==================================================================================
//   @desc    Create a company profile (Employer Only)
//   @route   POST /api/companies
//   @access  Private (Employer)
// ==================================================================================
exports.createCompany = async (req, res) => {
  try {
    // *** BUSINESS LOGIC CHECK ***
    // An employer should only have one company profile. We first check if a
    // company profile already exists for the logged-in user.
    const existingCompany = await Company.findOne({ employer: req.user.id });

    if (existingCompany) {
      return res.status(400).json({
        message:
          "You have already created a company profile. You can update it instead.",
      });
    }

    // Add the logged-in user's ID to the request body to link the company to the employer.
    // The `protect` middleware has already run, so `req.user.id` is available.
    req.body.employer = req.user.id;

    // Create the company with the data from the request body.
    const company = await Company.create(req.body);

    res.status(201).json({
      success: true,
      data: company,
    });
  } catch (error) {
    console.error("Error creating company:", error);
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res
        .status(400)
        .json({ message: "Validation failed", errors: messages });
    }
    res.status(500).json({ message: "Server error while creating company." });
  }
};

// ==================================================================================
//   @desc    Update a company profile (Employer Only)
//   @route   PUT /api/companies/:id
//   @access  Private (Employer)
// ==================================================================================
exports.updateCompany = async (req, res) => {
  try {
    let company = await Company.findById(req.params.id);

    if (!company) {
      return res
        .status(404)
        .json({ message: "Company not found with this ID." });
    }

    // *** CRITICAL AUTHORIZATION CHECK ***
    // Ensure the user trying to update the company profile is the one who owns it.
    // Even though `authorize('Employer')` middleware confirms their role, this prevents
    // one employer from editing another employer's company profile.
    if (company.employer.toString() !== req.user.id) {
      return res.status(403).json({
        message:
          "Forbidden: You are not authorized to update this company profile.",
      });
    }

    // Find the company by its ID and update it.
    // { new: true } returns the modified document.
    // { runValidators: true } ensures updates adhere to schema validation.
    company = await Company.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: company,
    });
  } catch (error) {
    console.error("Error updating company:", error);
    res.status(500).json({ message: "Server error while updating company." });
  }
};
