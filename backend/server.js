// Load environment variables from .env file into process.env
require("dotenv").config();

// Import required packages
const express = require("express"); // Web framework for creating routes
const cors = require("cors"); // Middleware for cross-origin requests
const jobRoutes = require("./routes/jobRoutes"); // Import our job routes

// Create an Express application instance
const app = express();

// ===== MIDDLEWARE =====
// Middleware runs before routes and processes requests

// Enable CORS - allows the Vue frontend (different port) to make requests
// MUST be before routes
app.use(cors());

// Parse incoming JSON request bodies into JavaScript objects
// Allows us to access req.body in controllers
app.use(express.json());

// ===== ROUTES =====
// Mount job routes - all routes from jobRoutes.js will be available
app.use("/", jobRoutes);

// ===== START SERVER =====
// Get PORT from .env or default to 5000
const PORT = process.env.PORT || 5000;

// Listen for incoming requests on the specified port
app.listen(PORT, () => {
  // This message appears in the terminal when server starts
  console.log(`Server running on http://localhost:${PORT}`);
});
