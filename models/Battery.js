const mongoose = require('mongoose');

const batterySchema = new mongoose.Schema({
  // Battery Details
  model: {
    type: String,
    required: true,
    trim: true
  },
  brand: {
    type: String,
    required: true,
    trim: true
  },
  brandModel: {
    type: String,
    required: true,
    trim: true
  },
  
  // Car Details
  carBrand: {
    type: String,
    required: true,
    trim: true,
    index: true
  },
  carModel: {
    type: String,
    required: true,
    trim: true,
    index: true
  },
  fuelType: {
    type: String,
    required: true,
    trim: true,
    index: true
  },
  
  // Pricing
  companyPrice: {
    type: Number,
    required: true,
    min: 0
  },
  offerPrice: {
    type: Number,
    required: true,
    min: 0
  },
  
  // Specifications
  warranty: {
    type: String,
    default: '60 Months'
  },
  capacity: {
    type: String,
    default: 'Standard'
  },
  
  // Metadata
  isActive: {
    type: Boolean,
    default: true
  },
  stock: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Compound indexes for faster queries
batterySchema.index({ carBrand: 1, carModel: 1, fuelType: 1 });
batterySchema.index({ brand: 1, model: 1 });

module.exports = mongoose.model('Battery', batterySchema);
