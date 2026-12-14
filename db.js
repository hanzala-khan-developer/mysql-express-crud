const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "user_db",
});

db.connect((err) => {
  if (err) {
    console.log("Database is not Connected:", err.message);
  } else {
    console.log("Database is Connected Successfully");
  }
});

module.exports = db;
