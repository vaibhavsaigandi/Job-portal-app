const cloudinary = require("cloudinary");
cloudinary.v2.config({
  // Use v2 of the Cloudinary API
  cloud_name: process.env.CLOUDINARY_NAME, // Use environment variables for security
  api_key: process.env.CLOUDINARY_API_KEY, // Use environment variables for security
  api_secret: process.env.CLOUDINARY_API_SECRET, // Use environment variables for security
  secure: true, // Ensure secure URLs
});
module.exports = cloudinary;

// Export the configured Cloudinary instance for use in other parts of the application
// This setup allows for easy integration of Cloudinary services in the application
// and keeps sensitive information out of the codebase by using environment variables.
