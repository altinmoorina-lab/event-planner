const Event = require('../models/Event')

// CREATE RESERVATION
const createEvent = async (req, res) => {
  try {
    const {
      title,
      date,
      location,
      description,
      eventType,
      customerName,
      time,
      guestCount,
      hallName,
      notes,
      status,
      createdBy
    } = req.body

    if (!title || !date || !location) {
      return res.status(400).json({
        message: 'Title, date, and location are required'
      })
    }

    if (!customerName || !hallName) {
      return res.status(400).json({
        message: 'Customer name and hall name are required'
      })
    }

    const existingReservation = await Event.findOne({
      date,
      hallName,
      status: { $ne: 'Cancelled' }
    })

    if (existingReservation) {
      return res.status(400).json({
        message: 'This hall is already booked for that day'
      })
    }

    const event = new Event({
      title,
      date,
      location,
      description,
      eventType,
      customerName,
      time,
      guestCount,
      hallName,
      notes,
      status,
      createdBy
    })

    await event.save()

    res.status(201).json({
      message: 'Reservation created successfully',
      event
    })
  } catch (error) {
    res.status(500).json({
      message: 'Error creating reservation',
      error: error.message
    })
  }
}

// GET ALL RESERVATIONS
const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 })
    res.json(events)
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching reservations',
      error: error.message
    })
  }
}

// DELETE RESERVATION
const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params

    const deletedEvent = await Event.findByIdAndDelete(id)

    if (!deletedEvent) {
      return res.status(404).json({
        message: 'Reservation not found'
      })
    }

    res.json({
      message: 'Reservation deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Error deleting reservation',
      error: error.message
    })
  }
}

// UPDATE RESERVATION
const updateEvent = async (req, res) => {
  try {
    const { id } = req.params
    const {
      title,
      date,
      location,
      description,
      eventType,
      customerName,
      time,
      guestCount,
      hallName,
      notes,
      status,
      createdBy
    } = req.body

    if (!title || !date || !location) {
      return res.status(400).json({
        message: 'Title, date, and location are required'
      })
    }

    if (!customerName || !hallName) {
      return res.status(400).json({
        message: 'Customer name and hall name are required'
      })
    }

    const conflictingReservation = await Event.findOne({
      _id: { $ne: id },
      date,
      hallName,
      status: { $ne: 'Cancelled' }
    })

    if (conflictingReservation) {
      return res.status(400).json({
        message: 'This hall is already booked for that day'
      })
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      id,
      {
        title,
        date,
        location,
        description,
        eventType,
        customerName,
        time,
        guestCount,
        hallName,
        notes,
        status,
        createdBy
      },
      { new: true, runValidators: true }
    )

    if (!updatedEvent) {
      return res.status(404).json({
        message: 'Reservation not found'
      })
    }

    res.json({
      message: 'Reservation updated successfully',
      event: updatedEvent
    })
  } catch (error) {
    res.status(500).json({
      message: 'Error updating reservation',
      error: error.message
    })
  }
}

module.exports = {
  createEvent,
  getEvents,
  deleteEvent,
  updateEvent
}