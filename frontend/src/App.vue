<template>
  <!-- Main container for the entire application -->
  <div id="app-container">
    <header>
      <h1>JobBoard ZA</h1>
      <p>Find your next opportunity</p>
    </header>

    <main>
      <!-- PostJobForm component for creating new jobs -->
      <PostJobForm @job-created="addJob" />

      <!-- JobList component displays all jobs and emits actions -->
      <JobList :jobs="jobs" @delete-job="deleteJob" @edit-job="editJob" />
    </main>
  </div>
</template>

<script>
import { ref, onMounted } from "vue";
// Fix: Import axios to make HTTP requests to the Node.js API
import axios from "axios";

import JobList from "./components/JobList.vue";
import PostJobForm from "./components/PostJobForm.vue";

export default {
  name: "App",
  components: {
    JobList,
    PostJobForm,
  },
  setup() {
    const jobs = ref([]);
    const apiUrl = import.meta.env.VITE_API_URL;

    // Fetch all jobs from backend API
    // Fetch all jobs from backend API
const fetchJobs = async () => {
  try {
    // Hits http://localhost:5000/jobs matching the express app.use("/jobs", jobRoutes)
    const response = await axios.get(`${apiUrl}/jobs`);
    jobs.value = response.data;
  } catch (error) {
    console.error("Error fetching jobs:", error);
  }
};
    // Add a new job
    const addJob = async (jobData) => {
      try {
        const response = await axios.post(`${apiUrl}/jobs`, jobData);
        jobs.value.push(response.data);
      } catch (error) {
        console.error("Error adding job:", error);
      }
    };

    // Delete a job by ID
    const deleteJob = async (id) => {
      try {
        await axios.delete(`${apiUrl}/jobs/${id}`);
        jobs.value = jobs.value.filter((job) => job.id !== id);
      } catch (error) {
        console.error("Error deleting job:", error);
      }
    };

    // Update an existing job by ID
    const editJob = async (id, jobData) => {
      try {
        const response = await axios.put(`${apiUrl}/jobs/${id}`, jobData);
        const index = jobs.value.findIndex((job) => job.id === id);
        if (index !== -1) {
          jobs.value[index] = response.data;
        }
      } catch (error) {
        console.error("Error updating job:", error);
      }
    };

    onMounted(() => {
      fetchJobs();
    });

    return {
      jobs,
      addJob,
      deleteJob,
      editJob,
    };
  },
};
</script>

<style scoped>
#app-container {
  font-family: Arial, sans-serif;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

header {
  text-align: center;
  margin-bottom: 40px;
  border-bottom: 2px solid #007bff;
  padding-bottom: 20px;
}

header h1 {
  color: #007bff;
  margin: 0;
}

header p {
  color: #666;
  margin: 10px 0 0 0;
}

main {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 30px;
}

@media (max-width: 768px) {
  main {
    grid-template-columns: 1fr;
  }
}
</style>
