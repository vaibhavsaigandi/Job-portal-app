// server/controllers/upload.controller.js

// We import the pre-configured cloudinary instance
const cloudinary = require("../config/cloudinary");

// This controller will generate a signature for our frontend to use.
const generateUploadSignature = async (req, res) => {
  try {
    // A timestamp is required for the signature. We generate it in seconds.
    // The `Math.round(new Date().getTime() / 1000)` part gets the current
    // time in seconds, which Cloudinary expects.
    const timestamp = Math.round(new Date().getTime() / 1000);

    // We can also specify a folder in Cloudinary where we want to store our resumes.
    // This helps keep our media library organized.
    const folder = "job-board/resumes";

    // Now, we use the Cloudinary SDK's utility function to create the signature.
    // It takes an object of parameters to sign and our API secret (which is
    // handled internally by the configured SDK).
    const signature = cloudinary.v2.utils.api_sign_request(
      {
        timestamp: timestamp,
        folder: folder,
      },
      process.env.CLOUDINARY_API_SECRET // Explicitly passing the secret for clarity
    );

    // We send back the signature, timestamp, and other necessary info to the frontend.
    // The frontend will need all of these to construct its direct API call to Cloudinary.
    res.status(200).json({
      success: true,
      data: {
        signature,
        timestamp,
        folder,
        cloudName: process.env.CLOUDINARY_CLOUD_NAME,
        apiKey: process.env.CLOUDINARY_API_KEY,
      },
    });
  } catch (error) {
    console.error("Error generating Cloudinary signature:", error);
    res.status(500).json({
      success: false,
      message: "Server Error: Could not generate upload signature.",
    });
  }
};

module.exports = {
  generateUploadSignature,
};
