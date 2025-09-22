const mongoose = require('mongoose');

const busBookingSchema = new mongoose.Schema({
  source: {
    type: String,
    required: true,
    trim: true
  },
  destination: {
    type: String,
    required: true,
    trim: true
  },
  departureDate: {
    type: Date,
    required: true
  },
  busType: {
    type: String,
    enum: ['Express', 'Luxury Sleeper', 'AC Volvo', 'Super Deluxe'],
    required: true
  },
  operator: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  availableSeats: {
    type: Number,
    required: true,
    min: 0
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  bookingStatus: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Add indexes for common queries
busBookingSchema.index({ source: 1, destination: 1, departureDate: 1 });
busBookingSchema.index({ user: 1, bookingStatus: 1 });

module.exports = mongoose.model('BusBooking', busBookingSchema);