const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();

app.use(cors());
app.use(express.json());


// ===============================
// TEST BACKEND
// ===============================

app.get('/', (req, res) => {
  res.json({
    message: 'Sahkaar Seva Backend is running!'
  });
});


// ===============================
// TEST DATABASE
// ===============================

app.get('/test-db', async (req, res) => {

  try {

    const result =
      await pool.query('SELECT NOW()');

    res.json({
      message: 'Database connected successfully!',
      time: result.rows[0].now
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: 'Database connection failed'
    });

  }

});


// ===============================
// REGISTER WORKER
// ===============================

app.post('/api/workers/register', async (req, res) => {

  try {

    const {
      name,
      phone,
      age,
      gender,
      skill,
      experience,
      address,
      city,
      pincode,
      language
    } = req.body;


    if (
      !name ||
      !phone ||
      !age ||
      !gender ||
      !skill ||
      !experience ||
      !address ||
      !city ||
      !pincode ||
      !language
    ) {

      return res.status(400).json({
        message: 'Please provide all worker details.'
      });

    }


    const result = await pool.query(
      `
      INSERT INTO workers
      (
        id,
        name,
        phone,
        age,
        gender,
        skill,
        experience,
        address,
        city,
        pincode,
        language,
        verified
      )
      VALUES
      (
        COALESCE((SELECT MAX(id) FROM workers), 0) + 1,
        $1,
        $2,
        $3,
        $4,
        $5,
        $6,
        $7,
        $8,
        $9,
        $10,
        true
      )
      RETURNING *
      `,
      [
        name,
        phone,
        Number(age),
        gender,
        skill,
        experience,
        address,
        city,
        pincode,
        language
      ]
    );


    res.status(201).json({
      message: 'Worker registered successfully!',
      worker: result.rows[0]
    });


  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: 'Worker registration failed.'
    });

  }

});


// ===============================
// GET WORKERS
// ===============================

app.get('/api/workers', async (req, res) => {

  try {

    const { service } = req.query;

    let result;

    if (service) {

      result = await pool.query(
        `
        SELECT *
        FROM workers
        WHERE skill = $1
        ORDER BY id DESC
        `,
        [service]
      );

    } else {

      result = await pool.query(
        `
        SELECT *
        FROM workers
        ORDER BY id DESC
        `
      );

    }


    res.json(result.rows);


  } catch (error) {

    console.error('Error fetching workers:', error);

    res.status(500).json({
      message: 'Failed to fetch workers.'
    });

  }

});


// ===============================
// START SERVER
// ===============================

const PORT = 5000;

app.listen(PORT, () => {

  console.log(
    `Backend running on http://localhost:${PORT}`
  );

});