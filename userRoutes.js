const express = require("express");
const router = express.Router();
const db = require("./db");

// 1. CREATE (POST /api/users)
router.post("/", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email or password are required" });
  }

  const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
  db.query(sql, [name, email, password], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ message: "This email is already exsist" });
      }
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: "User created succussfully", id: result.insertId });
  });
});

// 2. READ ALL (GET /api/users)
router.get("/", (req, res) => {
  db.query("SELECT id, name, email FROM users", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(rows);
  });
});

// 3. READ ONE (GET /api/users/:id)
router.get("/:id", (req, res) => {
  const { id } = req.params;
  if (isNaN(id)) return res.status(400).json({ message: "ID number honi chahiye." });

  db.query("SELECT id, name, email FROM users WHERE id = ?", [id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    if (rows.length === 0) return res.status(404).json({ message: "User nahi mila." });
    res.status(200).json(rows[0]);
  });
});

// 4. UPDATE (PUT /api/users/:id)
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, password } = req.body;
  if (isNaN(id)) return res.status(400).json({ message: "ID number honi chahiye." });
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email aur password teeno dein." });
  }

  const sql = "UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?";
  db.query(sql, [name, email, password, id], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ message: "Yeh email pehle se kisi aur ke paas hai." });
      }
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0) return res.status(404).json({ message: "User nahi mila." });
    res.status(200).json({ message: "User update ho gaya!" });
  });
});

// 5. DELETE (DELETE /api/users/:id)
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  if (isNaN(id)) return res.status(400).json({ message: "ID number honi chahiye." });

  db.query("DELETE FROM users WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: "User nahi mila." });
    res.status(200).json({ message: "User delete ho gaya!" });
  });
});

module.exports = router;
