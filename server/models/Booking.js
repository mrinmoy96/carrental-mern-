const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    car:       { type: mongoose.Schema.Types.ObjectId, ref: 'Car',      required: true },
    customer:  { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
    agency:    { type: mongoose.Schema.Types.ObjectId, ref: 'Agency',   required: true },
    startDate: { type: Date,   required: true },
    numDays:   { type: Number, required: true, min: 1, max: 30 },
    endDate:   { type: Date,   required: true },
    totalCost: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
