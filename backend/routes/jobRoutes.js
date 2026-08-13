// Import Express and create a router instance
const express = require("express");
const router = express.Router();
// Import controller functions
const jobController = require("../controllers/jobController");

// Define routes and map them to controller functions
router.get("/jobs", jobController.getAllJobs);

router.get("/jobs/:id", jobController.getJobById);

router.post("/jobs", jobController.createJob);

router.put("/jobs/:id", jobController.updateJob);

router.delete("/jobs/:id", jobController.deleteJob);

module.exports = router;
