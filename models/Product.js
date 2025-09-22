const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  platform: { type: String, required: true },
  stock: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  images: [String],
  qualityTag: String,
  description: String,
  category: String
});

module.exports = mongoose.model('Product', ProductSchema);