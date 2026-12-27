const express = require("express");
const router = express.Router();

const db = require("../db");

// Registration API
router.post("/", (req, res) => {
  const { name, email, phone, camp } = req.body;

  // Validate empty fields
  if (!name?.trim() || !email?.trim() || !phone?.trim() || !camp?.trim()) {
    return res.status(400).json({
      message: "Please fill all the fields!",
    });
  }

  // Validate email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email.trim())) {
    return res.status(400).json({
      message: "Please enter a valid email address!",
    });
  }

  // Validate phone number (10 digits)
  const phonePattern = /^[0-9]{10}$/;

  if (!phonePattern.test(phone.trim())) {
    return res.status(400).json({
      message: "Please enter a valid 10-digit phone number!",
    });
  }

  const sql = `
    INSERT INTO registrations (name, email, phone, camp)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, email, phone, camp], (err, result) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        message: "Registration failed!",
      });
    }

    res.status(201).json({
      message: "Registration successful!",
      registrationId: result.insertId,
    });
  });
});

// Get All Registrations
router.get("/", (req, res) => {
  const sql = "SELECT * FROM registrations ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        message: "Failed to fetch registrations!",
      });
    }

    res.status(200).json(results);
  });
});

module.exports = router;
