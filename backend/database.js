const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "alley@1976",
  database: "green_corridor",
  allowPublicKeyRetrieval: true
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("MySQL Connected Successfully!");
  }
});

module.exports = db;
