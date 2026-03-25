const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const customerSchema = new mongoose.Schema(
  {
    fullName:  { type: String,  required: true, trim: true },
    email:     { type: String,  required: true, unique: true, lowercase: true, trim: true },
    phone:     { type: String,  required: true, match: [/^\d{10}$/, 'Phone must be 10 digits'] },
    licenseNo: { type: String,  required: true, trim: true },
    password:  { type: String,  required: true, minlength: 6 },
    role:      { type: String,  default: 'customer', immutable: true },
  },
  { timestamps: true }
);

customerSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

customerSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

customerSchema.set('toJSON', {
  transform: (_doc, ret) => { delete ret.password; return ret; },
});

module.exports = mongoose.model('Customer', customerSchema);
