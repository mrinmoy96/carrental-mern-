const Booking = require('../models/Booking');
const Car     = require('../models/Car');

exports.bookCar = async (req, res) => {
  const { carId, startDate, numDays } = req.body;
  if (!carId || !startDate || !numDays)
    return res.status(400).json({ message: 'carId, startDate, and numDays are required.' });

  const days = Number(numDays);
  if (days < 1 || days > 30)
    return res.status(400).json({ message: 'numDays must be 1–30.' });

  const start = new Date(startDate);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  if (isNaN(start.getTime()) || start < today)
    return res.status(400).json({ message: 'startDate must be today or future.' });

  try {
    const car = await Car.findById(carId);
    if (!car || !car.isAvailable)
      return res.status(400).json({ message: 'Car is not available.' });

    const endDate   = new Date(start);
    endDate.setDate(endDate.getDate() + days);

    const booking = await Booking.create({
      car: car._id, customer: req.user._id, agency: car.agency,
      startDate: start, numDays: days, endDate,
      totalCost: car.rentPerDay * days,
    });

    car.isAvailable = false;
    await car.save();

    await booking.populate([
      { path: 'car',      select: 'vehicleModel vehicleNumber rentPerDay' },
      { path: 'customer', select: 'fullName email phone' },
      { path: 'agency',   select: 'agencyName' },
    ]);

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAgencyBookings = async (req, res) => {
  const filter = { agency: req.user._id };
  if (req.query.carId) filter.car = req.query.carId;
  try {
    const bookings = await Booking.find(filter)
      .populate('car',      'vehicleModel vehicleNumber rentPerDay')
      .populate('customer', 'fullName email phone licenseNo')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAgencyStats = async (req, res) => {
  try {
    const id = req.user._id;
    const [totalCars, availableCars, bookings] = await Promise.all([
      Car.countDocuments({ agency: id }),
      Car.countDocuments({ agency: id, isAvailable: true }),
      Booking.find({ agency: id }),
    ]);
    res.json({
      totalCars, availableCars,
      totalBookings: bookings.length,
      totalRevenue: bookings.reduce((s, b) => s + b.totalCost, 0),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
