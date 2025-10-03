const express = require("express");
const router = express.Router();
const pool = require("../db");

router.post("/", async (req, res) => {
  try {
    const { content, post_id, user_id } = req.body;
    const result = await pool.query(
      `INSERT INTO comments (content, post_id, user_id)
       VALUES ($1,$2,$3) RETURNING *`,
      [content, post_id, user_id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:post_id", async (req, res) => {
  const { post_id } = req.params;
  const result = await pool.query(
    `SELECT c.*, u.first_name, u.last_name
     FROM comments c
     JOIN users u ON c.user_id = u.id
     WHERE c.post_id = $1`,
    [post_id]
  );
  res.json(result.rows);
});

module.exports = router;
