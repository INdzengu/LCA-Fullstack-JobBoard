// Load environment variables from .env file into process.env
require("dotenv").config();

// Import required packages
const express = require("express"); // Web framework for creating routes
const cors = require("cors"); // Middleware for cross-origin requests
const jobRoutes = require("./routes/jobRoutes"); // Import job routes

// Create Express application instance
const app = express();

// ===== MIDDLEWARE =====
// Enable CORS to allow Vue frontend to send requests from a different port
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// ===== ROUTES =====
// Mount job routes at /jobs endpoint so GET / maps to http://localhost:5000/jobs
app.use("/jobs", jobRoutes);

// ===== START SERVER =====
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
