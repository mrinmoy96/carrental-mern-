const mongoose = require('mongoose');

const carSchema = new mongoose.Schema(
  {
    agency:          { type: mongoose.Schema.Types.ObjectId, ref: 'Agency', required: true },
    vehicleModel:    { type: String,  required: true, trim: true },
    vehicleNumber:   { type: String,  required: true, unique: true, uppercase: true, trim: true },
    seatingCapacity: { type: Number,  required: true, min: 1, max: 50 },
    rentPerDay:      { type: Number,  required: true, min: 1 },
    isAvailable:     { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Car', carSchema);
