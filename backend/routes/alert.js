const express = require("express");
const router = express.Router();
const db = require("../database");

// Add New Alert
router.post("/create", (req, res) => {
  let message = req.body.message;

  let sql = "INSERT INTO traffic_alerts (message) VALUES (?)";

  db.query(sql, [message], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        message: "Failed to add alert",
      });
    }

    res.status(201).json({
      message: "Alert added successfully",
    });
  });
});

// Get All Alerts
router.get("/all", (req, res) => {
    let sql = "SELECT * FROM traffic_alerts ORDER BY id DESC";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Failed to fetch alerts"
            });
        }

        res.json(result);
    });
});

module.exports = router;
