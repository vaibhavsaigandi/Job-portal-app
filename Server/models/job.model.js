// 1. Import Mongoose
const mongoose = require("mongoose");
const { Schema } = mongoose; // Destructuring for cleaner code

// 2. Define the Job Schema
const jobSchema = new Schema(
  {
    // The title of the job posting (e.g., "Senior React Developer").
    title: {
      type: String,
      required: [true, "Job title is required."],
      trim: true,
    },
    // A detailed description of the job responsibilities, requirements, etc.
    description: {
      type: String,
      required: [true, "Job description is required."],
    },
    // The physical or remote location of the job.
    location: {
      type: String,
      required: [true, "Job location is required."],
      trim: true,
    },
    // The type of employment for the job.
    jobType: {
      type: String,
      // The enum validator ensures that jobType can only be one of these specified values.
      // This enforces data consistency.
      enum: ["Full-Time", "Part-Time", "Contract", "Internship"],
      required: [true, "Job type is required."],
    },
    // The salary or salary range for the job.
    // We model this as an object for better querying and filtering capabilities.
    salaryRange: {
      min: {
        type: Number,
        min: [0, "Minimum salary cannot be negative."],
      },
      max: {
        type: Number,
        min: [0, "Maximum salary cannot be negative."],
      },
    },
    // 3. Establish relationships with Company and User (Employer)
    // Reference to the Company this job is for.
    company: {
      type: Schema.Types.ObjectId,
      ref: "Company", // This string 'Company' must match the model name we used in company.model.js
      required: true,
    },
    // Reference to the specific User (Employer) who posted this job.
    employer: {
      type: Schema.Types.ObjectId,
      ref: "User", // This string 'User' must match the model name we used in user.model.js
      required: true,
    },
  },
  // 4. Add Schema Options
  {
    // Automatically add createdAt and updatedAt timestamps.
    timestamps: true,
  }
);

// 5. Create and Export the Job Model
const Job = mongoose.model("Job", jobSchema);

module.exports = Job;
