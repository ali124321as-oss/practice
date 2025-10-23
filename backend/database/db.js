const mysql = require("mysql2");

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
}).promise();

// Test DB connection
db.query("SELECT 1")
  .then(() => {
    console.log("✅ MySQL connection established:", process.env.DB_NAME);
  })
  .catch((err) => {
    console.error("❌ MySQL connection failed:", err);
  });

// Enable event scheduler
db.query("SET GLOBAL event_scheduler = ON")
  .then(() => console.log(" EVENT SCHEDULER ON"))
  .catch(err => console.log(" Failed to enable scheduler", err));

module.exports = db;



