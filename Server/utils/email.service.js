// server/utils/email.service.js

const nodemailer = require("nodemailer");

// This is the core function that will send emails.
// It takes an 'options' object containing the recipient, subject, and message.
const sendEmail = async (options) => {
  // 1. Create a Nodemailer "Transporter"
  // A transporter is an object that knows how to send emails. It's configured
  // once with the connection details of the email service provider (the "post office").
  const transporter = nodemailer.createTransport({
    // These details are pulled securely from your .env file.
    // Your code remains clean and environment-agnostic.
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    // `secure: false` is typically used for port 587 with STARTTLS.
    // `secure: true` would be used for port 465 (SMTPS).
    secure: false,
    auth: {
      user: process.env.EMAIL_USER, // Your service username (e.g., 'apikey' for SendGrid)
      pass: process.env.EMAIL_PASS, // Your service password or API key
    },
  });

  // 2. Define the Email Options
  // This object specifies the details of the email itself.
  const mailOptions = {
    from: `Job Board <${process.env.EMAIL_FROM}>`, // The "from" name and address
    to: options.to, // The recipient's email address
    subject: options.subject, // The subject line
    html: options.html, // The main content of the email, formatted as HTML
    // text: options.text,     // You can also include a plain-text version for email clients that don't render HTML
  };

  // 3. Send the Email
  // The transporter's `sendMail` method takes the mail options and sends the email.
  // It returns a promise, so we await its completion.
  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info.response);
  } catch (error) {
    console.error("Error sending email:", error);
    // In a real app, you might want to re-throw the error or handle it more gracefully
    // so the calling function knows that the email failed to send.
    throw new Error("Email could not be sent.");
  }
};

// Export the function so it can be used in other parts of our application,
// such as our controllers.
module.exports = sendEmail;
