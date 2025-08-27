// 1. Import Mongoose
// We need mongoose to connect to our MongoDB database.
const mongoose = require("mongoose");

// 2. Define the Database Connection Function
// We create an asynchronous function because database connections are not instantaneous.
// They are network operations that take time, so we use async/await to handle them cleanly.
const connectDB = async () => {
  try {
    // 3. Attempt to Connect
    // mongoose.connect() attempts to connect to the MongoDB cluster specified by the URI
    // string. We pull this URI from our environment variables for security and flexibility.
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // 4. Log a Success Message
    // If the connection is successful, the 'await' completes without an error.
    // We log a confirmation message to the console, including the host of the connected database.
    // This is very useful for debugging and confirming you're connected to the right database.
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // 5. Handle Connection Errors
    // If mongoose.connect() fails (e.g., wrong URI, database is down), it will throw an error.
    // The 'catch' block will execute, logging the error message for debugging.
    console.error(`Error: ${error.message}`);

    // 6. Exit the Application on Failure
    // A connection to the database is critical for our application to function.
    // If we can't connect, there's no point in keeping the server running.
    // process.exit(1) terminates the Node.js process with a 'failure' exit code.
    process.exit(1);
  }
};

// 7. Export the Function
// We export the connectDB function so we can import and use it in our main server file, index.js.
module.exports = connectDB;

// const mongoose = require("mongoose");

// const connectDB = async () => {
//   try {
//     console.log("Connecting to MongoDB...");
//     const conn = await mongoose.connect(process.env.MONGO_URI);
//     console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
//   } catch (error) {
//     console.error("❌ Database connection error:", error.message);
//     console.error("Full error:", error);
//     process.exit(1);
//   }
// };

// module.exports = connectDB;
