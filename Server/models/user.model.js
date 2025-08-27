// 1. Import Mongoose
const mongoose = require("mongoose");
// Import bcryptjs for password hashing
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// 2. Define the User Schema
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide your name."],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Please provide your email."],
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Please provide a password."],
      // This prevents the password from being sent to the client in any query
      // by default. We have to explicitly ask for it if we need it.
      select: false,
    },
    role: {
      type: String,
      enum: ["Applicant", "Employer"],
      default: "Applicant",
    },
    resumeUrl: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// 3. Instance Method to Generate Auth Token
userSchema.methods.generateAuthToken = function () {
  // 'this' refers to the user document
  const token = jwt.sign(
    { userId: this._id, role: this.role, name: this.name, email: this.email },

    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );
  return token;
};

// 5. Mongoose Middleware to Hash Password Before Saving
// The 'pre' hook runs before the specified action, in this case, 'save'.
// We use a standard function declaration here because we need access to 'this',
// which refers to the document being saved. Arrow functions do not bind 'this'.
userSchema.pre("save", async function (next) {
  // This is a crucial check. We only want to hash the password if it's a new user
  // or if the existing user is modifying their password. If we didn't have this,
  // the password would be re-hashed every time a user updates their email or name,
  // which would break authentication.
  if (!this.isModified("password")) {
    return next(); // If password hasn't been modified, move to the next middleware.
  }

  // Generate a "salt" for the hash. The salt is random data that's mixed with the password
  // before hashing. This ensures that even if two users have the same password, their
  // hashes will be different. '12' is the salt round or cost factor - a higher number
  // means more secure but slower. 12 is a very good standard.
  const salt = await bcrypt.genSalt(12);

  // Now, hash the password using the generated salt.
  this.password = await bcrypt.hash(this.password, salt);

  // Proceed with the save operation.
  next();
});

// 4. Create and Export the Model
const User = mongoose.model("User", userSchema);

module.exports = User;
