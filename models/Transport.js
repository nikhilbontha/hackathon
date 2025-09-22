const mongoose = require('mongoose');

const SeatSchema = new mongoose.Schema({
  seatNo: { type: String, required: true },
  type: { type: String, required: true },
  price: { type: Number, required: true },
  availability: { type: Boolean, default: true }
});

const TransportSchema = new mongoose.Schema({
  type: { type: String, required: true }, // train, bus, etc.
  provider: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  departure: { type: Date, required: true },
  arrival: { type: Date, required: true },
  duration: String,
  seats: [SeatSchema],
  rating: { type: Number, default: 0 }
});

module.exports = mongoose.model('Transport', TransportSchema);