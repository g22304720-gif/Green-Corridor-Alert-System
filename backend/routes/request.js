const express = require("express");
const router = express.Router();
const db = require("../database");

// Add new emergency request

router.post("/create", (req, res) => {
  const { start, destination, priority } = req.body;
  const sql = `
    INSERT INTO emergency_requests
    (start_location, destination, priority)
    VALUE (?,?,?)
    `;
  db.query(sql, [start, destination, priority], (err, result) => {
    if (err) {
      console.log(err);

      return res.status(500).json({
        message: "Failed to create request",
      });
    }

    res.status(201).json({
      message: "Emergency request created successfully",
      requestId: result.insertId,
    });
  });
});

// Get all emergency requests

router.get("/all", (req, res) => {
  let sql = "SELECT * FROM emergency_requests ORDER BY id DESC";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to fetch requests",
      });
    }

    res.json(result);
  });
});

// Update emergency request status

router.put("/update-status/:id", (req, res) => {
  let id = req.params.id;
  let status = req.body.status;

  let sql = "UPDATE emergency_requests SET status = ? WHERE id = ?";

  db.query(sql, [status, id], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to update status",
      });
    }

    res.json({
      message: "Status updated successfully",
    });
  });
});


module.exports = router;
