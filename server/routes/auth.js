const express = require('express');
const { body } = require('express-validator');
const { registerCustomer, registerAgency, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

const customerRules = [
  body('fullName').trim().notEmpty().withMessage('Full name is required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('phone').matches(/^\d{10}$/).withMessage('Phone must be 10 digits'),
  body('licenseNo').trim().notEmpty().withMessage('Licence number is required'),
  body('password').isLength({ min: 6 }).withMessage('Password min 6 chars'),
];

const agencyRules = [
  body('agencyName').trim().notEmpty().withMessage('Agency name is required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('phone').matches(/^\d{10}$/).withMessage('Phone must be 10 digits'),
  body('address').trim().notEmpty().withMessage('Address is required'),
  body('password').isLength({ min: 6 }).withMessage('Password min 6 chars'),
];

router.post('/register/customer', customerRules, registerCustomer);
router.post('/register/agency',   agencyRules,   registerAgency);
router.post('/login', login);
router.get('/me',     protect, getMe);

module.exports = router;
