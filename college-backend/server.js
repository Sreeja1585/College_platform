const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 PostgreSQL connection (Neon / Railway URL pettu ikkada)
const pool = new Pool({
  connectionString: "postgresql://neondb_owner:npg_oXe3ntJbD1jg@ep-muddy-feather-a4k0s8pr-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
  ssl: {
    rejectUnauthorized: false,
  },
});

// ✅ GET all colleges
app.get("/colleges", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM colleges");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// ✅ GET single college by ID
app.get("/college/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM colleges WHERE id = $1",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "College not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// 🚀 start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});