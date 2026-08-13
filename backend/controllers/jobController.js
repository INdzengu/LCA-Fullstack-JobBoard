// Import the job model functions
const jobModel = require("../models/jobModel");

// Controller function for GET /jobs - retrieve all jobs
async function getAllJobs(req, res) {
  try {
    // Call the model function to get all jobs
    const jobs = await jobModel.getAll();
    // Send the jobs array as JSON response
    res.json(jobs);
  } catch (error) {
    // Log the error for debugging
    console.error(error);
    // Send error response with 500 (server error) status
    res.status(500).json({ error: "Failed to fetch jobs" });
  }
}

// Controller function for GET /jobs/:id - retrieve a single job
async function getJobById(req, res) {
  try {
    // Extract the id from the URL parameter (e.g., /jobs/5 -> id = 5)
    const job = await jobModel.getById(req.params.id);
    // Check if job was found
    if (!job) {
      // Return 404 (not found) if job doesn't exist
      return res.status(404).json({ error: "Job not found" });
    }
    // Send the job as JSON response
    res.json(job);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch job" });
  }
}

// Controller function for POST /jobs - create a new job
async function createJob(req, res) {
  try {
    // Destructure the job data from the request body
    const { title, company, location, description } = req.body;

    // Validate that all required fields are provided
    if (!title || !company || !location || !description) {
      // Return 400 (bad request) if any field is missing
      return res.status(400).json({ error: "All fields are required" });
    }

    // Call model to insert the new job
    const job = await jobModel.create(title, company, location, description);
    // Return 201 (created) status with the new job
    res.status(201).json(job);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create job" });
  }
}

// Controller function for PUT /jobs/:id - update an existing job
async function updateJob(req, res) {
  try {
    // Get the id from URL and data from request body
    const { title, company, location, description } = req.body;

    // Validate all fields are provided
    if (!title || !company || !location || !description) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Call model to update the job with matching id
    const job = await jobModel.update(
      req.params.id,
      title,
      company,
      location,
      description,
    );
    // Send updated job
    res.json(job);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update job" });
  }
}

// Controller function for DELETE /jobs/:id - delete a job
async function deleteJob(req, res) {
  try {
    await jobModel.remove(req.params.id);
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete job" });
  }
}

// Export all controller functions
module.exports = {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
};
