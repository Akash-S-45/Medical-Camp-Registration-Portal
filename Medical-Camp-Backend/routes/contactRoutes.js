const express = require("express");
const router = express.Router();

const db = require("../db");

// Contact API
router.post("/", (req, res) => {
  const { name, email, message } = req.body;

  // Validate empty fields
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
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

  const sql = `
    INSERT INTO contact_messages (name, email, message)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        message: "Message sending failed!",
      });
    }

    res.status(201).json({
      message: "Message sent successfully!",
      messageId: result.insertId,
    });
  });
});

// Get All Contact Messages
router.get("/", (req, res) => {
  const sql = "SELECT * FROM contact_messages ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        message: "Failed to fetch contact messages!",
      });
    }

    res.status(200).json(results);
  });
});

module.exports = router;
