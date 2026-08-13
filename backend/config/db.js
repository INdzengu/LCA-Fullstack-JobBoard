// Load environment variables from .env file
require("dotenv").config();
// Import mysql2/promise for async/await support
const mysql = require("mysql2/promise");

// Create a connection pool instead of individual connections
// A pool manages multiple connections efficiently
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Export the pool so other files can use it
module.exports = pool;
