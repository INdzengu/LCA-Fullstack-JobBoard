<template>
  <section class="job-list">
    <h2>Available Jobs</h2>

    <div v-if="jobs.length === 0" class="no-jobs">
      <p>No jobs available at the moment.</p>
    </div>

    <div v-else class="jobs-grid">
      <div v-for="job in jobs" :key="job.id" class="job-card">
        <h3>{{ job.title }}</h3>
        
        <p class="company">
          <strong>{{ job.company }}</strong>
        </p>

        <p class="location">📍 {{ job.location }}</p>

        <p class="description">{{ job.description }}</p>

        <p class="date">Posted: {{ formatDate(job.created_at) }}</p>

        <div class="actions">
          <!-- Direct method binding with explicit button type -->
          <button 
            type="button" 
            @click.stop="openEditForm(job)" 
            class="btn-edit"
          >
            Edit
          </button>
          
          <button 
            type="button" 
            @click.stop="confirmDelete(job.id)" 
            class="btn-delete"
          >
            Delete
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Popup: Rendered only when editingJob is not null -->
    <div v-if="editingJob" class="edit-modal">
      <div class="modal-content">
        <h3>Edit Job Listing</h3>
        
        <form @submit.prevent="submitEdit">
          <div class="form-group">
            <label>Job Title</label>
            <input v-model="editingJob.title" type="text" required />
          </div>

          <div class="form-group">
            <label>Company</label>
            <input v-model="editingJob.company" type="text" required />
          </div>

          <div class="form-group">
            <label>Location</label>
            <input v-model="editingJob.location" type="text" required />
          </div>

          <div class="form-group">
            <label>Description</label>
            <textarea v-model="editingJob.description" rows="4" required></textarea>
          </div>

          <div class="modal-actions">
            <button type="submit" class="btn-save">Save Changes</button>
            <button type="button" @click="closeModal" class="btn-cancel">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "JobList",
  props: {
    jobs: {
      type: Array,
      required: true,
    },
  },
  emits: ["delete-job", "edit-job"],
  data() {
    return {
      // Holds job object selected for editing
      editingJob: null,
    };
  },
  methods: {
    formatDate(dateString) {
      if (!dateString) return "N/A";
      return new Date(dateString).toLocaleDateString();
    },

    openEditForm(job) {
      // Alert popup confirms click handler execution
      alert("Edit button clicked for job ID: " + job.id);
      console.log("Opening edit form for:", job);
      // Copy job object to avoid direct prop mutation
      this.editingJob = { ...job };
    },

    closeModal() {
      this.editingJob = null;
    },

    submitEdit() {
      if (this.editingJob) {
        // Emit updated record to parent App.vue component
        this.$emit("edit-job", this.editingJob.id, {
          title: this.editingJob.title,
          company: this.editingJob.company,
          location: this.editingJob.location,
          description: this.editingJob.description,
        });
        this.editingJob = null; // Hide modal
      }
    },

    confirmDelete(id) {
      if (confirm("Are you sure you want to delete this job?")) {
        this.$emit("delete-job", id);
      }
    },
  },
};
</script>

<style scoped>
.job-list {
  padding: 20px;
}

.jobs-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.job-card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  position: relative;
  z-index: 1;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 15px;
  position: relative;
  z-index: 100;
}

.btn-edit,
.btn-delete {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer !important;
  font-size: 0.95em;
  font-weight: bold;
  pointer-events: auto !important;
}

.btn-edit {
  background-color: #28a745;
  color: white;
}

.btn-edit:hover {
  background-color: #218838;
}

.btn-delete {
  background-color: #dc3545;
  color: white;
}

/* Modal Overlay styling */
.edit-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.modal-content {
  background: white;
  padding: 30px;
  border-radius: 8px;
  width: 100%;
  max-width: 500px;
}

.form-group {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
}

.form-group input,
.form-group textarea {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.modal-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.btn-save {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 4px;
  cursor: pointer;
  flex: 1;
}

.btn-cancel {
  background-color: #6c757d;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 4px;
  cursor: pointer;
  flex: 1;
}
</style>