const express = require('express');
const { bookCar, getAgencyBookings, getAgencyStats } = require('../controllers/bookingController');
const { protect, agencyOnly, customerOnly } = require('../middleware/auth');

const router = express.Router();

router.post('/',      protect, customerOnly, bookCar);            // Customer only
router.get('/agency', protect, agencyOnly,   getAgencyBookings);  // Agency only
router.get('/stats',  protect, agencyOnly,   getAgencyStats);     // Agency only

module.exports = router;
