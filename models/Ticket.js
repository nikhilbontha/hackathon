const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['bus', 'train', 'flight', 'movie'],
    required: true
  },
  source: {
    type: String,
    required: function() { return ['bus', 'train', 'flight'].includes(this.type); },
    trim: true
  },
  destination: {
    type: String,
    required: function() { return ['bus', 'train', 'flight'].includes(this.type); },
    trim: true
  },
  departureDate: {
    type: Date,
    required: function() { return ['bus', 'train', 'flight'].includes(this.type); }
  },
  returnDate: {
    type: Date,
    required: function() { return this.type === 'flight' && this.isRoundTrip; }
  },
  operator: {
    type: String,
    required: function() { return this.type !== 'movie'; }
  },
  // For flights
  isRoundTrip: {
    type: Boolean,
    default: false
  },
  flightNumber: String,
  // For trains
  trainNumber: String,
  trainName: String,
  class: {
    type: String,
    enum: ['1A', '2A', '3A', 'SL', 'CC', 'EC'],
    required: function() { return this.type === 'train'; }
  },
  // For movies
  theater: {
    type: String,
    required: function() { return this.type === 'movie'; }
  },
  movieName: {
    type: String,
    required: function() { return this.type === 'movie'; }
  },
  showTime: {
    type: Date,
    required: function() { return this.type === 'movie'; }
  },
  screen: String,
  // Common fields
  price: {
    type: Number,
    required: true
  },
  availableSeats: {
    type: Number,
    required: true,
    min: 0
  },
  amenities: [{
    type: String
  }],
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
ticketSchema.index({ type: 1, source: 1, destination: 1, departureDate: 1 });
ticketSchema.index({ type: 1, movieName: 1, showTime: 1 });
ticketSchema.index({ user: 1, bookingStatus: 1 });

module.exports = mongoose.model('Ticket', ticketSchema);