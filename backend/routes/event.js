const express = require('express')
const router = express.Router()
const {
  createEvent,
  getEvents,
  deleteEvent,
  updateEvent
} = require('../controllers/eventController')

router.post('/', createEvent)
router.get('/', getEvents)
router.delete('/:id', deleteEvent)
router.put('/:id', updateEvent)

module.exports = router