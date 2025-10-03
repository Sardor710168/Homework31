const express = require("express")
const router = express.Router()
const pool = require("../db")
const { error } = require("console")

router.post("/", async (requestAnimationFrame, res) =>{
    try{
        const { first_name, last_name, email, password, phone_number, address } = require.body
        const result = await pool.query(
            `INSERT INTO users (first_name, last_name, email, password, phone_number, address)
            VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
            [first_name, last_name, email, password, phone_number, address]
        )
        res.join(result.rows[0])
    } catch (err) {
        res.status(500).json({error: err.message})
    }
})

router.get("/", async (req, res) =>{
    const result = await pool.query("SELECT *FROM users")
    res.json(result.rows)
})

module.exports = router