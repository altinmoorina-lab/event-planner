const mongoose = require('mongoose')

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    date: {
      type: String,
      required: true
    },
    location: {
      type: String,
      required: true
    },
    description: {
      type: String,
      default: ''
    },
    eventType: {
      type: String,
      default: 'Wedding'
    },
    customerName: {
      type: String,
      default: ''
    },
    time: {
      type: String,
      default: ''
    },
    guestCount: {
      type: Number,
      default: 0
    },
    hallName: {
      type: String,
      default: 'Main Hall'
    },
    notes: {
      type: String,
      default: ''
    },
    status: {
      type: String,
      enum: ['Pending', 'Reserved', 'Cancelled'],
      default: 'Reserved'
    },
    createdBy: {
      type: String
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Event', eventSchema)