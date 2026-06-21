const db = require("../config/db");

// Get participants by event
exports.getParticipantsByEvent = (req, res) => {
  const { eventId } = req.params;

  const sql = "SELECT * FROM participants WHERE event_id = ? ORDER BY id DESC";

  db.query(sql, [eventId], (err, results) => {
    if (err) {
      console.error("Error fetching participants:", err);
      return res.status(500).json({ message: "Server error" });
    }

    res.json(results);
  });
};

// Add participant
exports.addParticipant = (req, res) => {
  const { eventId } = req.params;
  const { name, status } = req.body;

  if (!name || !status) {
    return res.status(400).json({ message: "Name and status are required" });
  }

  if (status !== "Going" && status !== "Not Going") {
    return res.status(400).json({ message: "Status must be Going or Not Going" });
  }

  const sql = "INSERT INTO participants (event_id, name, status) VALUES (?, ?, ?)";

  db.query(sql, [eventId, name, status], (err, result) => {
    if (err) {
      console.error("Error adding participant:", err);
      return res.status(500).json({ message: "Server error" });
    }

    res.status(201).json({
      message: "Participant added successfully",
      participant: {
        id: result.insertId,
        event_id: eventId,
        name,
        status,
      },
    });
  });
};

// Delete participant
exports.deleteParticipant = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM participants WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting participant:", err);
      return res.status(500).json({ message: "Server error" });
    }

    res.json({ message: "Participant deleted successfully" });
  });
};