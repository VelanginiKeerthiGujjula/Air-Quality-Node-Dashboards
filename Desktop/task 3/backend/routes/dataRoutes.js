// backend/routes/dataRoutes.js
const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/data', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM sensor_data');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
