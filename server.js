const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "school_db",
    password: "your_password",
    port: 5432,
});

// test route
app.get("/", (req, res) => {
    res.send("Backend working");
});

// get users
app.get("/users", async (req, res) => {
    const result = await pool.query("SELECT * FROM users");
    res.json(result.rows);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});