const jwt      = require('jsonwebtoken');
const Customer = require('../models/Customer');
const Agency   = require('../models/Agency');

const protect = async (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer '))
    return res.status(401).json({ message: 'Not authenticated. Please login.' });

  const token = auth.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.role = decoded.role;
    req.user = decoded.role === 'customer'
      ? await Customer.findById(decoded.id).select('-password')
      : await Agency.findById(decoded.id).select('-password');

    if (!req.user) return res.status(401).json({ message: 'Account not found.' });
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token.' });
  }
};

const agencyOnly = (req, res, next) => {
  if (req.role !== 'agency')
    return res.status(403).json({ message: 'Access restricted to agencies only.' });
  next();
};

const customerOnly = (req, res, next) => {
  if (req.role !== 'customer')
    return res.status(403).json({ message: 'Access restricted to customers only.' });
  next();
};

module.exports = { protect, agencyOnly, customerOnly };
