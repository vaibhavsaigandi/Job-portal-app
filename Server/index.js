// require("dotenv").config();
// const express = require("express");
// const connectDB = require("./config/db"); // Import the database connection function
// const authRoutes = require("./routes/auth.routes"); // Import the auth routes
// const jobRoutes = require("./routes/jobs.routes"); // Import the job routes
// const companyRoutes = require("./routes/company.routes"); // Import the company routes
// const ApplicationRoutes = require("./routes/application.routes"); // Import the application routes
// connectDB();
// const app = express();
// app.use(express.json());
// const PORT = process.env.PORT || 5000;
// app.get("/", (req, res) => {
//   console.log("Welcome to the Job Board API!");
//   res.json({ message: "Welcome to the Job Board API!" });
// });
// app.use("/api/auth", authRoutes); // Use the auth routes for the /api/auth endpoint
// app.use("/api/jobs", jobRoutes); // Use the job routes for the /api/jobs endpoint
// app.use("/api/company", companyRoutes); // Use the company routes for the /api/company endpoint
// app.use("/api/application", ApplicationRoutes); // Use the application routes for the /api/application endpoint
// const server = app.listen(PORT, () => {
//   console.log(`✅ Server successfully started on port ${PORT}`);
//   console.log(`🌐 Open: http://localhost:${PORT}`);
//   console.log(`📱 Test: curl http://localhost:${PORT}/`);
// });

// server.on("error", (error) => {
//   console.error("❌ Server error:", error);
// });

require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

// Connect to database
connectDB();

const app = express(); // Create an Express application
app.use(express.json()); // Parse incoming JSON requests
app.use(
  cors({
    origin: [
      "http://localhost:5176", // Your Vite dev server (FIXED: was 'https//locahost:5176')
      "http://localhost:3000", // Common React dev server
      "http://localhost:5173", // Default Vite port
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);
// Add request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

const PORT = process.env.PORT || 5000;

// Root route
app.get("/", (req, res) => {
  console.log("Welcome to the Job Board API!");
  res.json({ message: "Welcome to the Job Board API!" });
});

// Import and use routes
const authRoutes = require("./routes/auth.routes");
const jobRoutes = require("./routes/jobs.routes");
const companyRoutes = require("./routes/company.routes");
const ApplicationRoutes = require("./routes/application.routes");
const UserRoutes = require("./routes/userDetails.routes");
const uploadRoutes = require("./routes/upload.routes");

app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/company", companyRoutes);
app.use("/api/application", ApplicationRoutes);
app.use("/api/user", UserRoutes);
app.use("/api/upload", uploadRoutes); // Use the upload routes for handling file uploads

// Start server
const server = app.listen(PORT, () => {
  console.log(`✅ Server successfully started on port ${PORT}`);
  console.log(`🌐 Open: http://localhost:${PORT}`);
});

server.on("error", (error) => {
  console.error("❌ Server error:", error);
});
