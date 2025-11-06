const mysql = require("mysql2");

// ✅ MySQL connection (change credentials if needed)
const db = mysql.createConnection({
  host: "localhost",
  user: "root", 
  password: "shivendra@2005", 
  database: "todo_app"
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL database");
  }
});

module.exports = db;
