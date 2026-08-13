<template>
  <!-- Main container for the entire application -->
  <div id="app-container">
    <!-- Header section with title -->
    <header>
      <h1>JobBoard ZA</h1>
      <p>Find your next opportunity</p>
    </header>

    <!-- Main content area with form and job list -->
    <main>
      <!-- PostJobForm component for creating new jobs -->
      <!-- @job-created listens for the job-created event from PostJobForm -->
      <!-- Calls addJob method when a new job is submitted -->
      <PostJobForm @job-created="addJob" />

      <!-- JobList component displays all jobs -->
      <!-- :jobs="jobs" passes the jobs array as a prop (read-only data) -->
      <!-- @delete-job listens for delete event from JobList -->
      <!-- @edit-job listens for edit event from JobList -->
      <JobList :jobs="jobs" @delete-job="deleteJob" @edit-job="editJob" />
    </main>
  </div>
</template>

<script>
// Import Vue composition API functions
import { ref, onMounted } from "vue";
// Import axios for making HTTP requests
// Import child components
import JobList from "./components/JobList.vue";
import PostJobForm from "./components/PostJobForm.vue";

export default {
  name: "App",
  // Register child components so they can be used in template
  components: {
    JobList,
    PostJobForm,
  },
  setup() {
    // Create a reactive ref to hold the jobs array
    // ref() makes the variable reactive - changes trigger re-renders
    const jobs = ref([]);

    // Get the API URL from environment variables
    // import.meta.env accesses Vite environment variables
    // VITE_API_URL is defined in frontend/.env
    const apiUrl = import.meta.env.VITE_API_URL;

    // Function to fetch all jobs from the backend API
    const fetchJobs = async () => {
      try {
        // Make GET request to /jobs endpoint
        const response = await axios.get(`${apiUrl}/jobs`);
        // Update jobs array with the response data
        jobs.value = response.data;
      } catch (error) {
        // Log any errors that occur during fetch
        console.error("Error fetching jobs:", error);
      }
    };

    // Function to add a new job (called when form is submitted)
    const addJob = async (jobData) => {
      try {
        // Make POST request to /jobs endpoint with new job data
        const response = await axios.post(`${apiUrl}/jobs`, jobData);
        // Add the returned job (with ID) to the local jobs array
        jobs.value.push(response.data);
      } catch (error) {
        console.error("Error adding job:", error);
      }
    };

    // Function to delete a job (called when delete button is clicked)
    const deleteJob = async (id) => {
      try {
        // Make DELETE request to /jobs/:id endpoint
        await axios.delete(`${apiUrl}/jobs/${id}`);
        // Remove the job from the local jobs array
        // filter() keeps only jobs that don't match the deleted id
        jobs.value = jobs.value.filter((job) => job.id !== id);
      } catch (error) {
        console.error("Error deleting job:", error);
      }
    };

    // Function to update an existing job (called when edit form is submitted)
    const editJob = async (id, jobData) => {
      try {
        // Make PUT request to /jobs/:id endpoint with updated data
        const response = await axios.put(`${apiUrl}/jobs/${id}`, jobData);
        // Find the index of the job in the local array
        const index = jobs.value.findIndex((job) => job.id === id);
        // If job is found, update it with the server response
        if (index !== -1) {
          jobs.value[index] = response.data;
        }
      } catch (error) {
        console.error("Error updating job:", error);
      }
    };

    // onMounted() runs when the component is mounted to the DOM
    // Perfect place to load initial data
    onMounted(() => {
      fetchJobs();
    });

    // Return all reactive data and functions so template can use them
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
/* Scoped styles only apply to this component */

#app-container {
  font-family: Arial, sans-serif;
  max-width: 1200px; /* Limit width on large screens */
  margin: 0 auto; /* Center the container */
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
  /* Grid layout: form on left, jobs on right */
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 30px;
}

/* Responsive design: stack on mobile */
@media (max-width: 768px) {
  main {
    grid-template-columns: 1fr;
  }
}
</style>
