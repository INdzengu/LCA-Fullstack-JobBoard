// backend/routes/jobRoutes.js
const express = require("express");
const router = express.Router();
const jobController = require("../controllers/jobController");

// GET /jobs - Fetch all jobs
router.get("/", jobController.getAllJobs);

// GET /jobs/:id - Fetch job by ID
router.get("/:id", jobController.getJobById);

// POST /jobs - Create new job
router.post("/", jobController.createJob);

// PUT /jobs/:id - Update job
router.put("/:id", jobController.updateJob);

// DELETE /jobs/:id - Delete job
router.delete("/:id", jobController.deleteJob);

module.exports = router;