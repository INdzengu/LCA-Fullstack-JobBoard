<template>
  <!-- Section containing the job listings -->
  <section class="job-list">
    <h2>Available Jobs</h2>

    <!-- Show this message if there are no jobs -->
    <div v-if="jobs.length === 0" class="no-jobs">
      <p>No jobs available at the moment.</p>
    </div>

    <!-- v-else shows this when jobs exist -->
    <!-- v-for loops through each job and creates a card for it -->
    <div v-else class="jobs-grid">
      <!-- :key is important for Vue to track which item is which -->
      <div v-for="job in jobs" :key="job.id" class="job-card">
        <h3>{{ job.title }}</h3>
        <!-- {{ }} displays the data from the job object -->
        <p class="company">
          <strong>{{ job.company }}</strong>
        </p>
        <p class="location">📍 {{ job.location }}</p>
        <p class="description">{{ job.description }}</p>
        <!-- Call formatDate function to display date nicely -->
        <p class="date">Posted: {{ formatDate(job.created_at) }}</p>

        <!-- Action buttons -->
        <div class="actions">
          <!-- @click="openEditForm(job)" calls the function when clicked -->
          <button @click="openEditForm(job)" class="btn-edit">Edit</button>
          <!-- Pass the job.id to confirmDelete function -->
          <button @click="confirmDelete(job.id)" class="btn-delete">
            Delete
          </button>
        </div>
      </div>
    </div>

    <!-- Edit modal - only shows if editingJob is not null -->
    <!-- v-if="editingJob" conditionally renders this section -->
    <div v-if="editingJob" class="edit-modal">
      <div class="modal-content">
        <h3>Edit Job</h3>
        <!-- Form to edit job details -->
        <!-- @submit.prevent="submitEdit" handles form submission -->
        <!-- .prevent stops the page from reloading (default form behavior) -->
        <form @submit.prevent="submitEdit">
          <!-- v-model creates two-way binding between input and data -->
          <input v-model="editingJob.title" placeholder="Job Title" required />
          <input v-model="editingJob.company" placeholder="Company" required />
          <input
            v-model="editingJob.location"
            placeholder="Location"
            required
          />
          <textarea
            v-model="editingJob.description"
            placeholder="Description"
            required
          ></textarea>

          <div class="modal-actions">
            <!-- type="submit" triggers the form submit -->
            <button type="submit" class="btn-save">Save</button>
            <!-- type="button" doesn't submit, just calls the click handler -->
            <button type="button" @click="editingJob = null" class="btn-cancel">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script>
// Import ref from Vue to manage component state
import { ref } from "vue";

export default {
  name: "JobList",
  // props are data passed from parent component (App.vue)
  props: {
    jobs: {
      type: Array,
      required: true, // This prop must be provided
    },
  },
  // emits defines which events this component can send to parent
  emits: ["delete-job", "edit-job"],

  setup(props, { emit }) {
    // Create a ref to track which job is being edited (null if none)
    const editingJob = ref(null);

    // Format date string to readable format
    const formatDate = (dateString) => {
      if (!dateString) return "N/A";
      // toLocaleDateString() converts to user's locale format
      return new Date(dateString).toLocaleDateString();
    };

    // Called when Edit button is clicked
    const openEditForm = (job) => {
      // Create a copy of the job object (... is spread operator)
      // This prevents accidentally modifying the original before saving
      editingJob.value = { ...job };
    };

    // Called when Save button in modal is clicked
    const submitEdit = () => {
      if (editingJob.value) {
        // emit() sends an event to the parent component (App.vue)
        // Passes the job id and updated data
        emit("edit-job", editingJob.value.id, {
          title: editingJob.value.title,
          company: editingJob.value.company,
          location: editingJob.value.location,
          description: editingJob.value.description,
        });
        // Close the modal by setting editingJob back to null
        editingJob.value = null;
      }
    };

    // Called when Delete button is clicked
    const confirmDelete = (id) => {
      // Show browser confirmation dialog
      if (confirm("Are you sure you want to delete this job?")) {
        // If user confirms, emit delete-job event to parent
        emit("delete-job", id);
      }
    };

    // Return all functions so template can access them
    return {
      editingJob,
      formatDate,
      openEditForm,
      submitEdit,
      confirmDelete,
    };
  },
};
</script>

<style scoped>
/* All styles here only apply to this component */

.job-list {
  padding: 20px;
}

.job-list h2 {
  color: #007bff;
  margin-bottom: 20px;
}

/* Style for empty state */
.no-jobs {
  text-align: center;
  padding: 40px;
  background: #f5f5f5;
  border-radius: 8px;
  color: #999;
}

.jobs-grid {
  display: grid;
  grid-template-columns: 1fr; /* One column layout */
  gap: 20px;
}

/* Individual job card styling */
.job-card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s; /* Smooth shadow change on hover */
}

.job-card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.job-card h3 {
  margin: 0 0 10px 0;
  color: #333;
}

.company {
  color: #007bff;
  margin: 5px 0;
}

.location {
  color: #666;
  margin: 5px 0;
}

.description {
  color: #555;
  margin: 15px 0;
  line-height: 1.6;
}

.date {
  color: #999;
  font-size: 0.9em;
  margin: 10px 0;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

/* Button styling */
.btn-edit,
.btn-delete {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9em;
  transition: background-color 0.3s;
}

.btn-edit {
  background-color: #28a745; /* Green */
  color: white;
}

.btn-edit:hover {
  background-color: #218838; /* Darker green */
}

.btn-delete {
  background-color: #dc3545; /* Red */
  color: white;
}

.btn-delete:hover {
  background-color: #c82333; /* Darker red */
}

/* Modal overlay - semi-transparent dark background */
.edit-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5); /* Semi-transparent black */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000; /* Appears above other content */
}

.modal-content {
  background: white;
  padding: 30px;
  border-radius: 8px;
  max-width: 500px;
  width: 90%;
}

.modal-content h3 {
  margin-top: 0;
  color: #007bff;
}

.modal-content form {
  display: flex;
  flex-direction: column; /* Stack inputs vertically */
  gap: 15px;
}

/* Input and textarea styling */
.modal-content input,
.modal-content textarea {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-family: Arial, sans-serif;
  font-size: 1em;
}

.modal-content textarea {
  min-height: 100px;
  resize: vertical; /* Allow vertical resize only */
}

.modal-actions {
  display: flex;
  gap: 10px;
}

.btn-save,
.btn-cancel {
  flex: 1; /* Equal width buttons */
  padding: 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1em;
  transition: background-color 0.3s;
}

.btn-save {
  background-color: #007bff; /* Blue */
  color: white;
}

.btn-save:hover {
  background-color: #0056b3; /* Darker blue */
}

.btn-cancel {
  background-color: #999; /* Gray */
  color: white;
}

.btn-cancel:hover {
  background-color: #777; /* Darker gray */
}
</style>
