// This file contains our custom middleware functions for authentication and authorization.

const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

// Primary Authentication Middleware (no changes)
exports.protect = async (req, res, next) => {
  let token;
  // console.log(req.headers)

  if (
    req.headers.authorization 
    //&&
    //req.headers.authorization.startsWith("Bearer")
  ) {
    try {

      token = req.headers.authorization
      //.split(" ")[1];
      // console.log(req.headers.authorization);
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.userId).select("-password");

      if (!req.user) {
        return res
          .status(401)
          .json({
            message: "User belonging to this token does no longer exist.",
          });
      }

      next();
    } catch (error) {
      console.error("Token verification failed:", error.name);
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }
};

// Authorization Middleware - Focus of this task
exports.authorize = (...roles) => {
  // e.g., authorize('Employer') -> roles = ['Employer']
  return (req, res, next) => {
    // 1. We assume `protect` has run, so `req.user` exists.
    //    We check if the user's role (e.g., 'Applicant') is present in the array of allowed roles.
    if (!roles.includes(req.user.role)) {
      // 2. THIS IS THE CRITICAL LOGIC: If the user's role is NOT in the allowed list,
      //    we stop the request-response cycle immediately by returning.
      //    We send the 403 status code and a clear error message.
      return res.status(403).json({
        message: `Forbidden: User role '${req.user.role}' is not authorized to access this route.`,
      });
    }

    // 3. If the check passes, we call `next()` to pass control to the next
    //    middleware or the final route controller.
    next();
  };
};
