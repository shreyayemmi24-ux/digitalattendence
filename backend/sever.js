

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// HOME PAGE
app.get("/test-db", (req, res) => {
    res.send("Digital Attendance Management System Running");
});

// 1. STUDENT DETAILS
app.get("/students", async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM student ORDER BY student_id");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// INSERT STUDENT
app.post("/students", async (req, res) => {
    try {
        const { roll_number, stud_name, email, phone_number, course_id } = req.body;

        const result = await db.query(
            `INSERT INTO student
            (roll_number, stud_name, email, phone_number, course_id)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [roll_number, stud_name, email, phone_number, course_id]
        );

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 2. COURSE DETAILS
app.get("/course", async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM course ORDER BY course_id");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3. DEPARTMENT DETAILS
app.get("/department", async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM department ORDER BY department_id");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. LOGIN DETAILS
app.get("/login", async (req, res) => {
    try {
        const result = await db.query(
            "SELECT login_id, username, role FROM login ORDER BY login_id"
        );
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 5. TEACHER DETAILS
app.get("/teacher", async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM teacher ORDER BY teacher_id");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 6. ATTENDANCE DETAILS
app.get("/attendance", async (req, res) => {
    try {
        const result = await db.query(
            "SELECT * FROM attendance ORDER BY attendance_id"
        );
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// START SERVER
app.listen(3000, () => {
    console.log("Digital Attendance Server running at http://localhost:3000");
});
