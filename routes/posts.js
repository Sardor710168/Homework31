const express = require("express")
const router = express.Router()
const pool = require("../db")
const { error } = require("console")

router.post("/", async (req, res) =>{
    try {
        const { title, content, slug, user_id } = req.body
        const result = await pool.query(
            `INSERT INTO POSTS (title, content, slug, user_id)
            VALUES ($1,$2,$3,$4) RETURNINNG *`,
            [title, content, slug, user_id]
        )
        res.json(result.rows[0])
    } catch (err) {
        res.status(500).json({ error: err.message})
    }
})

router.get("/", async (req, res) =>{
    const result = await pool.query("SELECT * FROM posts")
    res.json(result.rows)
})

module.exports = router
