// Import the database connection pool
const pool = require("../config/db");

// Get all jobs from the database
async function getAll() {
  // Get a connection from the pool
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query("SELECT * FROM jobs");
    return rows;
  } finally {
    // Always release the connection back to the pool
    connection.release();
  }
}

// Get a single job by ID
async function getById(id) {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query("SELECT * FROM jobs WHERE id = ?", [
      id,
    ]);
    return rows[0];
  } finally {
    connection.release();
  }
}

// Create a new job in the database
async function create(title, company, location, description) {
  const connection = await pool.getConnection();
  try {
    const [result] = await connection.query(
      "INSERT INTO jobs (title, company, location, description) VALUES (?, ?, ?, ?)",
      [title, company, location, description],
    );

    return { id: result.insertId, title, company, location, description };
  } finally {
    connection.release();
  }
}

// Update an existing job by ID
async function update(id, title, company, location, description) {
  const connection = await pool.getConnection();
  try {
    // UPDATE query sets new values where id matches
    await connection.query(
      "UPDATE jobs SET title = ?, company = ?, location = ?, description = ? WHERE id = ?",
      [title, company, location, description, id],
    );
    // Return the updated job object
    return { id, title, company, location, description };
  } finally {
    connection.release();
  }
}

// Delete a job by ID
async function remove(id) {
  const connection = await pool.getConnection();
  try {
    // DELETE query removes the row where id matches
    await connection.query("DELETE FROM jobs WHERE id = ?", [id]);
    // Return success confirmation
    return { success: true };
  } finally {
    connection.release();
  }
}

// Export all functions so controllers can use them
module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
