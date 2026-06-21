const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET ALL
router.get("/", (req, res) => {
  db.query("SELECT * FROM postimi ORDER BY id DESC", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// CREATE
router.post("/", (req, res) => {
  const { title, content, author_name } = req.body;

  const sql =
    "INSERT INTO postimi (title, content, author_name) VALUES (?, ?, ?)";

  db.query(sql, [title, content, author_name], (err) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json({ success: true });
  });
});

// DELETE
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM postimi WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json({ success: true });
  });
});

// UPDATE
router.put("/:id", (req, res) => {
  const { title, content, author_name } = req.body;

  const sql =
    "UPDATE postimi SET title=?, content=?, author_name=? WHERE id=?";

  db.query(sql, [title, content, author_name, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json({ success: true });
  });
});

module.exports = router;