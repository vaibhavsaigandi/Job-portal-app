const Job = require("../models/job.model");
const Company = require("../models/company.model");

exports.getAllJobs = async (req, res) => {
  try {
    // 1. DYNAMICALLY BUILD THE QUERY OBJECT
    // This object will hold all our filtering and search criteria.
    const queryObj = {};

    // A. Filtering by specific fields from query parameters
    // If a 'jobType' is provided in the URL query, add it to our Mongoose query object.
    if (req.query.jobType) {
      queryObj.jobType = req.query.jobType;
    }
    // If a 'location' is provided, we use a regular expression for a case-insensitive search.
    // This means searching for "remote" will match "Remote", "remote", etc.
    if (req.query.location) {
      queryObj.location = { $regex: req.query.location, $options: "i" };
    }

    // B. Keyword search functionality
    // If a 'search' term is provided, we look for it in both the 'title' and 'description'.
    // The '$or' operator in MongoDB finds documents that match any of the conditions in the array.
    if (req.query.search) {
      queryObj.$or = [
        { title: { $regex: req.query.search, $options: "i" } }, // Case-insensitive search on title
        { description: { $regex: req.query.search, $options: "i" } }, // Case-insensitive search on description
      ];
    }

    // 2. SETUP PAGINATION
    // Parse 'page' and 'limit' from query, providing sensible defaults.
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    // Calculate the number of documents to 'skip' for the current page.
    // E.g., for page 2 with a limit of 10, we skip the first 10 documents.
    const skip = (page - 1) * limit;

    // 3. EXECUTE THE QUERY
    // We first build the query chain without awaiting it.
    const jobsQuery = Job.find(queryObj)
      .populate("company", "companyName logo") // Populate with select company fields
      .sort({ createdAt: -1 }) // Sort by newest first
      .skip(skip) // Apply pagination skip
      .limit(limit); // Apply pagination limit

    // To provide pagination metadata, we need the total count of documents that match
    // the filters, but *before* applying skip and limit.
    const totalJobs = await Job.countDocuments(queryObj);
    const totalPages = Math.ceil(totalJobs / limit);

    // Now, we finally execute the main query to get the jobs for the current page.
    const jobs = await jobsQuery;

    // 4. SEND THE RESPONSE
    // We send a structured response including the data and the pagination metadata.
    // The frontend will use this metadata to render page numbers, "next" buttons, etc.
    res.status(200).json({
      success: true,
      count: jobs.length, // The number of jobs on the current page
      pagination: {
        currentPage: page,
        totalPages,
        totalJobs, // The total number of jobs matching the filter
      },
      data: jobs,
    });
  } catch (error) {
    console.error("Error fetching jobs:", error);
    res.status(500).json({ message: "Server error while fetching jobs." });
  }
};

exports.getJobById = async (req, res) => {
  try {
    const jobId = req.params.id;
    const job = await Job.findById(jobId).populate(
      "company",
      "companyName description website"
    );
    if (!job) {
      return res.status(404).json({ message: "Job not found" }); // Return 404 if job not found
    }
    res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    console.error("Error fetching job by ID:", error);
    if (error.kind === "ObjectId") {
      return res.status(404).json({ message: "Invalid job ID format" }); // Return 400 for invalid ID format
    }
    res.status(500).json({
      message: "Server error while fetching job",
      data: error.message,
    });
  }
};

exports.createJob = async (req, res) => {
  try {
    req.body.employer = req.user.id; // Set the employer ID from the authenticated user
    const company = await Company.findOne({ employer: req.user.id }); // Find the company associated with the authenticated user
    if (!company) {
      return res.status(400).json({
        message: "Cannot post a job.You must create a company profile first",
      });
    }
    req.body.company = company.id; // Set the company ID in the job data
    const job = await Job.create(req.body); // Create the job
    res.status(201).json({
      message: "Job created successfully",
      data: job,
      success: true,
    });
  } catch (error) {
    console.error("Error creating a job", error);
    if (error.name === "ValidationError") {
      // Handle validation errors
      const messages = Object.values(error.errors).map((val) => val.message);
      return res
        .status(400)
        .json({ message: "Validation failed", errors: messages });
    }
    res.status(500).json({ message: "Server error while creating job." });
  }
};

exports.updateJob = async (req, res) => {
  try {
    let job = await Job.findById(req.params.id); // Find the job by ID
    if (!job) {
      return res.status(404).json({ message: "Job not found with this ID" });
    }
    // Check if the authenticated user is the employer of the job
    if (job.employer.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "You are not authorized to update this job" }); // 403 Forbidden error
    }

    job = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // Return the updated job document
      runValidators: true, // Run validation on the updated data
    });
    res.status(200).json({
      message: "Job updated successfully",
      data: job,
      success: true,
    });
  } catch (error) {
    console.error("Error updating a job", error);
    if (error.name === "ValidationError") {
      // Handle validation errors
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        message: "Validation failed",
        errors: messages,
      });
    }
    res.stauts(500).json({
      message: "Server error while updating job.",
    });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id); // Find the job by ID
    if (!job) {
      return res.status(400).json({
        message: "Job not found with this ID",
      });
    }
    if (job.employer.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Forbidden :you are not authorized to delete this job", // 403 Forbidden error
      });
    }

    await job.deleteOne(); // Remove the job from the database
    res.status(200).json({
      message: "Job deleted successfully",
      success: true,
    });
  } catch (error) {
    console.error("Error deleting a job", error);
    res.status(500).json({
      message: "Server error while deleting job.",
    });
  }
};
