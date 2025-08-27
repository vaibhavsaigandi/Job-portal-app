// 1. Import Mongoose
const mongoose = require("mongoose");
const { Schema } = mongoose; // Destructuring for cleaner code

// 2. Define the Application Schema
// This schema represents the link between a User (Applicant) and a Job they have applied for.
const applicationSchema = new Schema(
  {
    // --- Relationship Fields ---

    // A reference to the Job that is being applied for.
    job: {
      type: Schema.Types.ObjectId,
      ref: "Job", // This MUST match the model name you used for your Job model.
      required: true, // An application must be for a specific job.
    },
    // A reference to the User who is applying.
    applicant: {
      type: Schema.Types.ObjectId,
      ref: "User", // This MUST match the model name you used for your User model.
      required: true, // An application must be submitted by a specific user.
    },

    // --- Data Fields ---

    // The current status of the application.
    status: {
      type: String,
      // The enum validator ensures that the status can only be one of these defined values.
      // This is critical for maintaining a predictable application workflow.
      enum: ["Applied", "Viewed", "Rejected", "Shortlisted"],
      // When a new application is created, it will automatically be set to 'Applied'.
      default: "Applied",
    },
    // The URL of the applicant's resume.
    // In a later step, we will handle the file upload to a cloud service (like Cloudinary)
    // and store the resulting public URL in this field.
    resumeURL: {
      type: String,
      required: [true, "A resume is required to apply."],
    },
  },
  // 3. Add Schema Options
  {
    // Automatically add createdAt and updatedAt timestamps.
    // 'createdAt' will be particularly useful to see when the application was submitted.
    timestamps: true,
  }
);

// 4. Create and Export the Application Model
const Application = mongoose.model("Application", applicationSchema);

module.exports = Application;
