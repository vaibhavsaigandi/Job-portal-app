const express = require("express");
const router = express.Router(); // Import the router from express
const { register, login } = require("../controllers/auth.controller"); // Import the register controller
router.get("/test", (req, res) => {
  res.json({ message: "Auth route working" });
});

router.post("/register", register); // Define the route for user registration

router.post("/login", login);
module.exports = router; // Export the router

// const express = require("express");
// const router = express.Router();

// router.get("/test", (req, res) => {
//   res.json({ message: "Auth route working" });
// });

// router.post("/register", (req, res) => {
//   res.json({ message: "Register route working" });
// });

// router.post("/login", (req, res) => {
//   res.json({ message: "Login route working" });
// });

// module.exports = router;
