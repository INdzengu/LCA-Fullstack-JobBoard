// backend/models/jobModel.js
const pool = require("../config/db");

// Get all jobs from the jobs table ordered by creation date
async function getAll() {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query("SELECT * FROM jobs ORDER BY created_at DESC");
    return rows;
  } finally {
    // Always release connection back to pool
    connection.release();
  }
}

// Get single job by ID
async function getById(id) {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query("SELECT * FROM jobs WHERE id = ?", [id]);
    return rows[0];
  } finally {
    connection.release();
  }
}

// Insert new job record
async function create(title, company, location, description) {
  const connection = await pool.getConnection();
  try {
    const [result] = await connection.query(
      "INSERT INTO jobs (title, company, location, description) VALUES (?, ?, ?, ?)",
      [title, company, location, description]
    );
    return { id: result.insertId, title, company, location, description, created_at: new Date() };
  } finally {
    connection.release();
  }
}

// Update existing job record
async function update(id, title, company, location, description) {
  const connection = await pool.getConnection();
  try {
    await connection.query(
      "UPDATE jobs SET title = ?, company = ?, location = ?, description = ? WHERE id = ?",
      [title, company, location, description, id]
    );
    return { id: Number(id), title, company, location, description };
  } finally {
    connection.release();
  }
}

// Remove job record
async function remove(id) {
  const connection = await pool.getConnection();
  try {
    await connection.query("DELETE FROM jobs WHERE id = ?", [id]);
    return { success: true };
  } finally {
    connection.release();
  }
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};