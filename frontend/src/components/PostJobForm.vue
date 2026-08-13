<template>
  <!-- Section for the job posting form -->
  <section class="post-job-form">
    <h2>Post a Job</h2>

    <!-- Form for submitting a new job -->
    <!-- @submit.prevent="submitForm" calls submitForm and prevents page reload -->
    <form @submit.prevent="submitForm">
      <!-- Job Title input -->
      <div class="form-group">
        <label for="title">Job Title</label>
        <!-- v-model creates two-way binding with form.title -->
        <!-- required attribute makes field mandatory -->
        <input
          id="title"
          v-model="form.title"
          type="text"
          placeholder="e.g., Senior Developer"
          required
        />
      </div>

      <!-- Company input -->
      <div class="form-group">
        <label for="company">Company</label>
        <input
          id="company"
          v-model="form.company"
          type="text"
          placeholder="e.g., Tech Corp"
          required
        />
      </div>

      <!-- Location input -->
      <div class="form-group">
        <label for="location">Location</label>
        <input
          id="location"
          v-model="form.location"
          type="text"
          placeholder="e.g., Johannesburg, SA"
          required
        />
      </div>

      <!-- Description textarea -->
      <div class="form-group">
        <label for="description">Description</label>
        <textarea
          id="description"
          v-model="form.description"
          placeholder="Describe the job position..."
          required
        ></textarea>
      </div>

      <!-- Submit button -->
      <button type="submit" class="btn-submit">Post Job</button>
    </form>
  </section>
</template>

<script>
// Import ref for creating reactive state
import { ref } from "vue";

export default {
  name: "PostJobForm",
  // Define which events this component emits to parent
  emits: ["job-created"],

  setup(props, { emit }) {
    // Create reactive form object to hold user input
    // v-model in template updates these values
    const form = ref({
      title: "",
      company: "",
      location: "",
      description: "",
    });

    // Called when form is submitted
    const submitForm = () => {
      // emit() sends the job-created event to parent (App.vue)
      // Passes a copy of the form data as payload
      emit("job-created", {
        title: form.value.title,
        company: form.value.company,
        location: form.value.location,
        description: form.value.description,
      });

      // Clear the form after submission for next entry
      form.value = {
        title: "",
        company: "",
        location: "",
        description: "",
      };
    };

    // Return form data and submit function so template can use them
    return {
      form,
      submitForm,
    };
  },
};
</script>

<style scoped>
/* All styles scoped to this component only */

.post-job-form {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  height: fit-content; /* Only as tall as content needs */
  position: sticky; /* Stays at top when scrolling */
  top: 20px; /* 20px from top of viewport */
}

.post-job-form h2 {
  color: #007bff;
  margin-top: 0;
}

/* Styling for each form field group */
.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #333;
  font-weight: bold;
}

/* Input and textarea styling */
.form-group input,
.form-group textarea {
  width: 100%; /* Full width */
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-family: Arial, sans-serif;
  font-size: 1em;
  box-sizing: border-box; /* Include padding in width calculation */
}

.form-group textarea {
  min-height: 100px;
  resize: vertical; /* Allow resize vertically only */
}

/* Focus state - highlights input when clicked */
.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #007bff; /* Blue border */
  box-shadow: 0 0 5px rgba(0, 123, 255, 0.5); /* Blue glow */
}

/* Submit button styling */
.btn-submit {
  width: 100%;
  padding: 12px;
  background-color: #007bff; /* Blue */
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1em;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s; /* Smooth color change */
}

.btn-submit:hover {
  background-color: #0056b3; /* Darker blue on hover */
}
</style>
