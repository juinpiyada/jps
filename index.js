// index.js
const express = require('express');
const pool = require('./db_conn');

const app = express();
const port = 3000;

// Root endpoint
app.get('/', (req, res) => {
  res.send('Campus Management API is running');
});

// GET all students
app.get('/api/students', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM students');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
