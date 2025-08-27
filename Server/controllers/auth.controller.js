// Import dependencies
const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Registration controller
exports.register = async (req, res) => {
  try {
    // Extract user data from the request body
    const { name, email, password, role } = req.body;

    // We keep this initial check for a fast failure if the body is completely wrong.
    if (!name || !email || !password) {
      return res.status(400).json({
        message:
          "Please provide all required fields: name, email, and password.",
      });
    }

    // Proactive check to provide a user-friendly error message.
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "An account with this email already exists." });
    }

    // Create a new user instance (password will be hashed by the pre-save hook)
    const newUser = new User({
      name,
      email,
      password,
      role,
    });

    // Save the new user to the database
    const savedUser = await newUser.save();

    // Send a success response
    res.status(201).json({
      message: "User registered successfully!",
      user: {
        id: savedUser.id,
        name: savedUser.name,
        email: savedUser.email,
        role: savedUser.role,
      },
    });
  } catch (error) {
    // 1. Check for Mongoose validation errors (e.g., required fields missing)
    // Mongoose throws a 'ValidationError' which contains an 'errors' object.
    if (error.name === "ValidationError") {
      // We can extract all the specific error messages into an array.
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        message: "Validation failed. Please check your input.",
        errors: messages,
      });
    }

    // 2. Check for the duplicate key error (for the unique email constraint)
    // The MongoDB driver throws an error with code 11000 for this.
    // This is our failsafe for race conditions.
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ message: "An account with this email already exists." });
    }

    // 3. For any other unexpected errors, send a generic 500 server error.
    console.error("Error during registration:", error);
    res.status(500).json({ message: "Server error during user registration." });
  }
};

// Login controller (remains unchanged)
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide both email and password." });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const payload = {
      userId: user.id,
      role: user.role,
      name: user.name,
      email: user.email,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).json({
      message: "Logged in successfully!",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ message: "Server error during user login." });
  }
};
