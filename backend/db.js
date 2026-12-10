
const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
    user: process.env."postgres",

    host: process.env.
    "local host
    database: process.env.studentdb
    password: process.env.
    shreya,
    port: process.env.5432
});

// Test database connection
pool.connect()
    .then(client => {
        console.log("PostgreSQL Connected Successfully!");
        client.release();
    })
    .catch(error => {
        console.log("Database Connection Error:", error.message);
    });

module.exports = pool;
