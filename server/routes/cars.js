const express = require('express');
const { getAvailableCars, getMyCars, addCar, updateCar } = require('../controllers/carController');
const { protect, agencyOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/',    getAvailableCars);                // Public
router.get('/my',  protect, agencyOnly, getMyCars);  // Agency only
router.post('/',   protect, agencyOnly, addCar);     // Agency only
router.put('/:id', protect, agencyOnly, updateCar);  // Agency only

module.exports = router;
