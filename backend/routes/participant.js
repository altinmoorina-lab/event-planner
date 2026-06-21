const express = require("express");
const router = express.Router();
const participantController = require("../controllers/participantController");

router.get("/:eventId", participantController.getParticipantsByEvent);
router.post("/:eventId", participantController.addParticipant);
router.delete("/delete/:id", participantController.deleteParticipant);

module.exports = router;