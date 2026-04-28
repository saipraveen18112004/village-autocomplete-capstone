console.log("SERVER LOADED: COUNT ROUTE ACTIVE");
const cors = require("cors");
const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());
app.use(cors());
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "villages_db",
  password: "postgres",
  port: 5432,
});

app.get("/", (req, res) => {
  res.send("Village API running");
});
app.get("/count", async (req, res) => {
  try {
    const result = await pool.query("SELECT COUNT(*) FROM village");
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

app.get("/states", async (req, res) => {
  const result = await pool.query(
    "SELECT id, name FROM state ORDER BY name"
  );
  res.json(result.rows);
});


// ADD HERE
app.get("/districts/:stateId", async (req, res) => {
  try {
    const { stateId } = req.params;

    const result = await pool.query(
      "SELECT id, name FROM district WHERE state_id = $1 ORDER BY name",
      [stateId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});
app.get("/subdistricts/:districtId", async (req, res) => {
  try {
    const { districtId } = req.params;

    const result = await pool.query(
      "SELECT id, name FROM subdistrict WHERE district_id = $1 ORDER BY name",
      [districtId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});


app.get("/villages/:subdistrictId", async (req, res) => {
  try {
    const { subdistrictId } = req.params;

    const result = await pool.query(
      "SELECT id, name FROM village WHERE subdistrict_id = $1 ORDER BY name LIMIT 100",
      [subdistrictId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});
app.get("/search", async (req, res) => {
  try {
    const { q } = req.query;

    const result = await pool.query(
      `SELECT 
        v.id,
        v.name as village,
        sd.name as subdistrict,
        d.name as district,
        s.name as state
       FROM village v
       JOIN subdistrict sd ON v.subdistrict_id = sd.id
       JOIN district d ON sd.district_id = d.id
       JOIN state s ON d.state_id = s.id
       WHERE v.name ILIKE $1
       LIMIT 20`,
      [`%${q}%`]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

app.get("/autocomplete", async (req, res) => {
  try {
    const q = req.query.q?.trim();

    if (!q) return res.json([]);

    const result = await pool.query(
      `SELECT 
        v.id as value,
        TRIM(v.name) as label,
        TRIM(v.name) || ', ' || sd.name || ', ' || d.name || ', ' || s.name || ', India' as fullAddress
       FROM village v
       JOIN subdistrict sd ON v.subdistrict_id = sd.id
       JOIN district d ON sd.district_id = d.id
       JOIN state s ON d.state_id = s.id
       WHERE LOWER(TRIM(v.name)) LIKE LOWER($1)
       ORDER BY 
         CASE 
           WHEN LOWER(TRIM(v.name)) LIKE LOWER($2) THEN 1
           ELSE 2
         END,
         v.name
       LIMIT 10`,
      [
        `%${q}%`,   // contains search
        `${q}%`      // priority prefix
      ]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});
app.listen(3000, () => {
  console.log("Server running on port 3000");
});