// Import all necessary models
const Application = require("../models/application.model");
const Job = require("../models/job.model");
const User = require("../models/user.model");
const sendEmail = require("../utils/email.service");

// ==================================================================================
//   @desc    Apply for a job (Applicant Only)
//   @route   POST /api/applications
//   @access  Private (Applicant)
// ==================================================================================
exports.createApplication = async (req, res) => {
  try {
    // The `protect` middleware gives us req.user. We are an authenticated user.
    // The `authorize('Applicant')` middleware ensures only applicants can reach here.
    const { jobId, resumeURL } = req.body;

    // 1. Validation: Check if job ID and resume URL are provided
    if (!jobId || !resumeURL) {
      return res
        .status(400)
        .json({ message: "Please provide a Job ID and a resume URL." });
    }

    // 2. Business Logic: Check if the job exists
    const job = await Job.findById(jobId).populate(
      "employer",
      "name email companyName"
    );
    if (!job) {
      return res.status(404).json({ message: "Job not found with this ID." });
    }

    // 3. Business Logic: Prevent an applicant from applying to the same job twice
    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: req.user.id,
    });

    if (existingApplication) {
      return res
        .status(400)
        .json({ message: "You have already applied for this job." });
    }

    // 4. Create the new application document
    const application = await Application.create({
      job: jobId,
      applicant: req.user.id,
      resumeURL,
      // The 'status' field will default to 'Applied' as defined in our model.
    });

    try {
      // 3. Construct the email options object.
      const emailOptions = {
        to: req.user.email, // The applicant's email from the JWT payload
        subject: `Application Received: ${job.title}`,
        // 4. Use a template literal to create a personalized HTML email.
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            <h2>Thank You for Your Application!</h2>
            <p>Hi ${req.user.name},</p>
            <p>This email confirms that we have successfully received your application for the position of <strong>${job.title}</strong>.</p>
            <p>The hiring team will review your submission, and you can track the status of your application on your dashboard.</p>
            <p>Thank you for your interest in this opportunity.</p>
            <br>
            <p>Best regards,</p>
            <p><strong>The Job Board Team</strong></p>
          </div>
        `,
      };

      // 5. Call our email specialist to send the email.
      await sendEmail(emailOptions);
    } catch (emailError) {
      // Log the error for debugging, but don't send a failure response to the client.
      console.error(
        `Failed to send confirmation email to ${req.user.email} for job ${jobId}:`,
        emailError
      );
    }
    // --- Employer Notification (New Code) ---
    // We now add a second, separate notification for the employer.
    // Thanks to .populate(), job.employer is now the full user object.
    console.log("Job details:", job);
    console.log("Employer details:", job.employer);
    console.log("Employer email:", job.employer.email);
    if (job.employer && job.employer.email) {
      console.log("Notifying employer at:", job.employer.email);
      try {
        // 2. Construct a new, different email for the employer.
        const employerEmailOptions = {
          to: job.employer.email,
          subject: `New Application for ${job.title}`,
          html: `
           <div style="font-family: Arial, sans-serif; line-height: 1.6;">
             <h2>New Application Received!</h2>
             <p>Hello ${job.employer.name},</p>
             <p>A new candidate, <strong>${req.user.name}</strong>, has just applied for the position of <strong>${job.title}</strong>.</p>
             <p>You can review this new application by logging into your employer dashboard.</p>
             <p>Click here to view your dashboard: <a href="${process.env.FRONTEND_URL}/employer-dashboard">View Applicants</a></p>
             <br>
             <p>Best regards,</p>
             <p><strong>The Job Board Team</strong></p>
           </div>
         `,
        };

        // 3. Call our email service again to send this second email.
        await sendEmail(employerEmailOptions);
      } catch (emailError) {
        console.error(
          `Failed to send notification email to employer ${job.employer.email}:`,
          emailError
        );
      }
    }

    // 201 Created is the correct status code for a successful resource creation.
    res.status(201).json({
      success: true,
      message: "Application submitted successfully!",
      data: application,
    });
  } catch (error) {
    console.error("Error creating application:", error);
    res
      .status(500)
      .json({ message: "Server error while submitting application." });
  }
};

// ==================================================================================
//   @desc    Get all applications submitted by the logged-in applicant
//   @route   GET /api/applications/my-applications
//   @access  Private (Applicant)
// ==================================================================================
exports.getMyApplications = async (req, res) => {
  try {
    // Find all applications where the 'applicant' field matches the logged-in user's ID.
    const applications = await Application.find({ applicant: req.user.id })
      .populate({
        path: "job",
        select: "title location", // Select which fields from the Job to show
        populate: {
          path: "company",
          select: "companyName", // Further populate the company name from the job
        },
      })
      .sort({ createdAt: -1 }); // Show newest applications first

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    console.error("Error fetching my applications:", error);
    res
      .status(500)
      .json({ message: "Server error while fetching applications." });
  }
};

// ==================================================================================
//   @desc    Get all applications for a specific job (Employer Only)
//   @route   GET /api/applications/job/:jobId
//   @access  Private (Employer)
// ==================================================================================
exports.getJobApplications = async (req, res) => {
  try {
    const { jobId } = req.params;

    // First, find the job to ensure it exists and to get the employer ID.
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found." });
    }

    // ** CRITICAL AUTHORIZATION CHECK **
    // Ensure the logged-in employer is the one who posted the job.
    // This prevents one employer from seeing applicants for another employer's job.
    if (job.employer.toString() !== req.user.id) {
      return res.status(403).json({
        message:
          "Forbidden: You are not authorized to view these applications.",
      });
    }

    // Find all applications for this job.
    const applications = await Application.find({ job: jobId }).populate({
      path: "applicant",
      select: "name email", // Only show the applicant's name and email to the employer
    });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    console.error("Error fetching job applications:", error);
    res
      .status(500)
      .json({ message: "Server error while fetching job applications." });
  }
};

// ==================================================================================
//   @desc    Update the status of an application (Employer Only)
//   @route   PUT /api/applications/:id
//   @access  Private (Employer)
// ==================================================================================
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id: applicationId } = req.params;

    // Check for a valid status
    const allowedStatuses = ["Apllied", "Viewed", "Shortlisted", "Rejected"];
    if (!status || !allowedStatuses.includes(status)) {
      return res
        .status(400)
        .json({ message: "Please provide a valid status." });
    }

    // Find the application and populate the associated job to check for ownership
    const application = await Application.findById(applicationId)
      .populate({
        path: "job",
        populate: {
          path: "employer", // this will give you full user document
        },
      })
      .populate("applicant"); // also get the applicant if you want

    if (!application) {
      return res.status(404).json({ message: "Application not found." });
    }

    // ** CRITICAL AUTHORIZATION CHECK **
    // Ensure the logged-in user owns the job this application is for.
    if (application.job.employer._id.toString() !== req.user.id) {
      return res.status(403).json({
        message:
          "Forbidden: You are not authorized to update this application.",
      });
    }

    // Update the application status
    application.status = status;
    await application.save();
    // 3. After successfully updating, send a notification email to the applicant.
    // We check if `application.user.email` exists to be safe.
    console.log("Applicant details:", application.applicant);
    console.log("Applicant email:", application.applicant.email);
    if (application.applicant && application.applicant.email) {
      try {
        const emailOptions = {
          to: application.applicant.email,
          subject: `Update on your application for ${application.job.title}`,
          html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>Application Status Update</h2>
          <p>Hi ${application.applicant.name},</p>
          <p>There has been an update on your application for the position of <strong>${application.job.title}</strong>.</p>
          <p>Your new status is: <strong>${status}</strong></p>
          <p>You can view further details and track all your applications by logging into your dashboard.</p>
          <br>
          <p>Best regards,</p>
          <p><strong>The Job Board Team</strong></p>
        </div>
      `,
        };

        await sendEmail(emailOptions);
      } catch (emailError) {
        console.error(
          `Failed to send status update email to ${application.applicant.email}:`,
          emailError
        );
      }
    }

    res.status(200).json({
      success: true,
      message: "Application status updated successfully.",
      data: application,
    });
  } catch (error) {
    console.error("Error updating application status:", error);
    res
      .status(500)
      .json({ message: "Server error while updating application status." });
  }
};
