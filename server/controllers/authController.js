const jwt      = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const Customer = require('../models/Customer');
const Agency   = require('../models/Agency');

const signToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

exports.registerCustomer = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

  const { fullName, email, phone, licenseNo, password } = req.body;
  try {
    if (await Customer.findOne({ email }) || await Agency.findOne({ email }))
      return res.status(409).json({ message: 'Email already registered.' });

    const customer = await Customer.create({ fullName, email, phone, licenseNo, password });
    res.status(201).json({ token: signToken(customer._id, 'customer'), user: customer, role: 'customer' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.registerAgency = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

  const { agencyName, email, phone, address, password } = req.body;
  try {
    if (await Agency.findOne({ email }) || await Customer.findOne({ email }))
      return res.status(409).json({ message: 'Email already registered.' });

    const agency = await Agency.create({ agencyName, email, phone, address, password });
    res.status(201).json({ token: signToken(agency._id, 'agency'), user: agency, role: 'agency' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: 'Email and password are required.' });

  try {
    let user = await Customer.findOne({ email });
    let role = 'customer';
    if (!user) { user = await Agency.findOne({ email }); role = 'agency'; }
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ message: 'Invalid email or password.' });

    res.json({ token: signToken(user._id, role), user, role });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMe = (req, res) => res.json({ user: req.user, role: req.role });
