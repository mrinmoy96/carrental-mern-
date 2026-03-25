const Car = require('../models/Car');

exports.getAvailableCars = async (_req, res) => {
  try {
    const cars = await Car.find({ isAvailable: true })
      .populate('agency', 'agencyName phone address')
      .sort({ rentPerDay: 1 });
    res.json(cars);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyCars = async (req, res) => {
  try {
    const cars = await Car.find({ agency: req.user._id }).sort({ createdAt: -1 });
    res.json(cars);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addCar = async (req, res) => {
  const { vehicleModel, vehicleNumber, seatingCapacity, rentPerDay } = req.body;
  if (!vehicleModel || !vehicleNumber || !seatingCapacity || !rentPerDay)
    return res.status(400).json({ message: 'All fields are required.' });

  try {
    if (await Car.findOne({ vehicleNumber: vehicleNumber.toUpperCase() }))
      return res.status(409).json({ message: 'Vehicle number already exists.' });

    const car = await Car.create({
      agency: req.user._id,
      vehicleModel,
      vehicleNumber,
      seatingCapacity: Number(seatingCapacity),
      rentPerDay: Number(rentPerDay),
    });
    res.status(201).json(car);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateCar = async (req, res) => {
  try {
    const car = await Car.findOne({ _id: req.params.id, agency: req.user._id });
    if (!car) return res.status(404).json({ message: 'Car not found.' });

    const { vehicleModel, vehicleNumber, seatingCapacity, rentPerDay, isAvailable } = req.body;

    if (vehicleNumber && vehicleNumber.toUpperCase() !== car.vehicleNumber) {
      if (await Car.findOne({ vehicleNumber: vehicleNumber.toUpperCase() }))
        return res.status(409).json({ message: 'Vehicle number already in use.' });
    }

    if (vehicleModel    !== undefined) car.vehicleModel    = vehicleModel;
    if (vehicleNumber   !== undefined) car.vehicleNumber   = vehicleNumber.toUpperCase();
    if (seatingCapacity !== undefined) car.seatingCapacity = Number(seatingCapacity);
    if (rentPerDay      !== undefined) car.rentPerDay      = Number(rentPerDay);
    if (isAvailable     !== undefined) car.isAvailable     = Boolean(isAvailable);

    await car.save();
    res.json(car);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
